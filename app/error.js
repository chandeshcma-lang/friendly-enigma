"use client";

export default function Error({ reset }) {
  return (
    <div className="card">
      <h1>Something went wrong</h1>
      <p className="switch">
        The app couldn't reach its database. If this site was just deployed,
        connect a Postgres database (DATABASE_URL) and redeploy.
      </p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
