export default function Navbar() {
  return (
    <nav className="w-full bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">LMS</h1>
      <ul className="flex gap-4">
        <li>Home</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}
