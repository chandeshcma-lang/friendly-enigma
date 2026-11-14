"use client";

import { useActionState } from "react";
import { updateProfile } from "@/app/actions";

export default function ProfileForm({ user }) {
  const [state, formAction, pending] = useActionState(updateProfile, {});

  return (
    <form action={formAction} className="card">
      <h1>Your information</h1>
      <label>
        Email
        <input value={user.email} disabled readOnly />
      </label>
      <label>
        Full name
        <input name="full_name" required maxLength={100} defaultValue={user.full_name} />
      </label>
      <div className="row">
        <label>
          Phone
          <input name="phone" type="tel" maxLength={30} defaultValue={user.phone} />
        </label>
        <label>
          City
          <input name="city" maxLength={100} defaultValue={user.city} />
        </label>
      </div>
      <label>
        About you
        <textarea name="bio" rows={4} maxLength={1000} defaultValue={user.bio} />
      </label>
      {state.error && <p className="msg error" role="alert">{state.error}</p>}
      {state.success && <p className="msg ok" role="status">{state.success}</p>}
      <button disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
    </form>
  );
}
