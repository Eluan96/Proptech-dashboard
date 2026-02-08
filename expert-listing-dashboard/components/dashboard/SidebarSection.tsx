import SidebarStats from './StatsSidebar';
import ListingImg from "../../assets/solar_home-linear.png";
import UsersImg from "../../assets/profile.png";

export default function SidebarSection() {
  return (
    <div className="flex flex-col md:flex-row xl:flex-col gap-5">
      <SidebarStats 
        title="Listings Overview" 
        icon={ListingImg}
        stats={[
          { label: 'Total', value: '1.8k' },
          { label: 'Active', value: '80' },
          { label: 'Archived', value: '1k' }
        ]} 
      />
      <SidebarStats 
        title="Users Overview"
        icon={UsersImg} 
        stats={[
          { label: 'Total', value: '20.7k' },
          { label: 'Riders', value: '8.5k' },
          { label: 'Subscribers', value: '7.5k' }
        ]} 
      />
    </div>
  );
}