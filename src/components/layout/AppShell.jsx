"use client";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#eef0ff] flex">
      {/* Sidebar */}
      <div className="w-[273px] shrink-0">
        <Sidebar />
      </div>

      {/* Right section */}
      <div className="flex-1 min-w-0">
        <Header />

        {/* Main content */}
        <main className="pt-[100px] px-3 pb-6">
          {children}
        </main>
      </div>
    </div>
  );
}