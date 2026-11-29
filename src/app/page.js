// app/check/page.tsx (or page.jsx)
"use client";

export default function TailwindCheck() {
  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-500">
          Tailwind is working!
        </h1>
        <p className="text-lg text-gray-700">
          If you see this styled text, Tailwind is installed correctly.
        </p>
      </div>
    </div>
  );
}
