export default function Input({ placeholder, type="text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="border p-2 w-full rounded"
    />
  );
}
