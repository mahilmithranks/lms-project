export default function CourseCard({ title, description }) {
  return (
    <div className="border p-4 rounded shadow-sm">
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
