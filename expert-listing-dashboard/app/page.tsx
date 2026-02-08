import PropertyFeed from "@/components/dashboard/PropertyFeeds";
import SalesOverviewSection from "@/components/dashboard/SalesOverviewSection";
import SidebarSection from "@/components/dashboard/SidebarSection";
import WelcomeHeader from "@/components/dashboard/WecomeHeader";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-10 px-4 md:px-12">
      <main className="mx-auto p-4 md:p-8 space-y-8">
        <WelcomeHeader name="Ahmed" />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 w-full">
            <SalesOverviewSection />
          </div>
          <div className="xl:col-span-1 w-full">
            <SidebarSection />
          </div>
        </div>

        <PropertyFeed />
      </main>
    </div>
  );
}
