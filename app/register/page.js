import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { register } from "@/app/actions";
import { getCurrentUser } from "@/lib/auth";

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect("/profile");
  return <AuthForm mode="register" action={register} />;
}
