import "./globals.css";

export const metadata = {
  title: "My Profile",
  description: "Sign in and keep your information up to date.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
