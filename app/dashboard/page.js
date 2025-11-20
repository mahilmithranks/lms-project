import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <Button label="Example Button" />
    </DashboardLayout>
  );
}
