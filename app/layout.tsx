import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusGuard – Block Slack Meeting Requests During Focus Time",
  description: "Automatically decline and defer Slack meeting requests during your focus blocks. Stay in flow, protect your deep work time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8cbe46f3-2ad3-4e9f-92d7-e3e8ac05b052"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
