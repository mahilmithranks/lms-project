import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function LoginPage() {
  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Login</h1>

      <Input placeholder="Email" />
      <div className="mt-4" />
      <Input placeholder="Password" type="password" />

      <div className="mt-6">
        <Button label="Login" />
      </div>
    </div>
  );
}
