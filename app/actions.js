"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { createSession, destroySession, getCurrentUser } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Compared against when the email is unknown, so response time doesn't reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

const field = (formData, name, max) =>
  String(formData.get(name) ?? "").trim().slice(0, max);

export async function register(_prev, formData) {
  const fullName = field(formData, "full_name", 100);
  const email = field(formData, "email", 200).toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!fullName) return { error: "Please enter your name.", email, fullName };
  if (!EMAIL_RE.test(email))
    return { error: "Please enter a valid email address.", email, fullName };
  if (password.length < 8)
    return { error: "Password must be at least 8 characters.", email, fullName };
  if (password.length > 200)
    return { error: "Password is too long.", email, fullName };

  const hash = await bcrypt.hash(password, 10);
  const { rows } = await query(
    `INSERT INTO users (email, password_hash, full_name)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING
     RETURNING id`,
    [email, hash, fullName]
  );
  if (!rows[0])
    return { error: "An account with this email already exists.", email, fullName };

  await createSession(rows[0].id);
  redirect("/profile");
}

export async function login(_prev, formData) {
  const email = field(formData, "email", 200).toLowerCase();
  const password = String(formData.get("password") ?? "").slice(0, 200);

  const { rows } = await query(
    "SELECT id, password_hash FROM users WHERE email = $1",
    [email]
  );
  const ok = await bcrypt.compare(password, rows[0]?.password_hash ?? DUMMY_HASH);
  if (!rows[0] || !ok) return { error: "Wrong email or password.", email };

  await createSession(rows[0].id);
  redirect("/profile");
}

export async function updateProfile(_prev, formData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const fullName = field(formData, "full_name", 100);
  if (!fullName) return { error: "Name can't be empty." };

  // The row is chosen by the signed-in session, never by anything in the form,
  // so people can only ever edit their own record.
  await query(
    `UPDATE users
        SET full_name = $1, phone = $2, city = $3, bio = $4, updated_at = now()
      WHERE id = $5`,
    [
      fullName,
      field(formData, "phone", 30),
      field(formData, "city", 100),
      field(formData, "bio", 1000),
      user.id,
    ]
  );
  revalidatePath("/profile");
  return { success: "Saved." };
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
