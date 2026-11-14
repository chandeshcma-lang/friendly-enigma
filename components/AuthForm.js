"use client";

import Link from "next/link";
import { useActionState } from "react";

export default function AuthForm({ mode, action }) {
  const [state, formAction, pending] = useActionState(action, {});
  const isRegister = mode === "register";

  return (
    <form action={formAction} className="card">
      <h1>{isRegister ? "Create your account" : "Sign in"}</h1>
      {isRegister && (
        <label>
          Full name
          <input name="full_name" required maxLength={100} defaultValue={state.fullName} autoComplete="name" />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" required defaultValue={state.email} autoComplete="email" />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          required
          minLength={isRegister ? 8 : undefined}
          autoComplete={isRegister ? "new-password" : "current-password"}
        />
        {isRegister && <small>At least 8 characters.</small>}
      </label>
      {state.error && <p className="msg error" role="alert">{state.error}</p>}
      <button disabled={pending}>
        {pending ? "Please wait…" : isRegister ? "Create account" : "Sign in"}
      </button>
      <p className="switch">
        {isRegister ? (
          <>Already have an account? <Link href="/login">Sign in</Link></>
        ) : (
          <>New here? <Link href="/register">Create an account</Link></>
        )}
      </p>
    </form>
  );
}
