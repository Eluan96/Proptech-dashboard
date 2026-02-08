export default function WelcomeHeader({ name }: { name: string }) {
  return (
    <h2 className="text-xl md:text-xl font-bold text-gray-900 tracking-tight">
      Welcome, {name}
    </h2>
  );
}
