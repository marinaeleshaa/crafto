import ThemeToggle from "@/components/shared/theme/ThemeToggle";
import Input from "@/components/ui/Input";

export default function Home() {
  return (
    <div className="bg-background h-screen">
      <ThemeToggle />
      <Input />
    </div>
  );
}
