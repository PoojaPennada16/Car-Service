"use client";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-[4px] border-[#E5E7EB] border-t-[#4F46E5]" />

        <p className="text-sm font-medium text-[#475467]">
          Loading...
        </p>
      </div>
    </div>
  );
}