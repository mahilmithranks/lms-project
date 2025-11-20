export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-200 p-4 hidden md:block">
        <h2 className="font-bold text-lg mb-4">Dashboard</h2>
        <ul className="space-y-2">
          <li>Home</li>
          <li>Courses</li>
          <li>Profile</li>
        </ul>
      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}
