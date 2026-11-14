import { redirect } from "next/navigation";
import ProfileForm from "@/components/ProfileForm";
import { logout } from "@/app/actions";
import { getCurrentUser } from "@/lib/auth";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <>
      <header className="topbar">
        <span>Signed in as <strong>{user.email}</strong></span>
        <form action={logout}>
          <button className="link">Sign out</button>
        </form>
      </header>
      <ProfileForm user={user} />
      <p className="meta">
        Last updated{" "}
        {new Date(user.updated_at).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "Asia/Kolkata",
        })}
      </p>
    </>
  );
}
