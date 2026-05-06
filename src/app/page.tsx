import ThemeToggle from "@/components/shared/theme/ThemeToggle";
import Dropdown from "@/components/ui/Dropdown";
import Input from "@/components/ui/Input";

export default function Home() {
  return (
    <div className="bg-background h-screen">
      <ThemeToggle />
      <Input />
      <Dropdown items={[{ label: "Item 1", href: "#" }, { label: "Item 2", href: "#" }]} />
    </div>
  );
}
