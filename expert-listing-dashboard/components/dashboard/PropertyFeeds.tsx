import FeaturedCard from './FeaturedCards';
import MostWImg from '../../assets/imgNew.png'
import HotImg from '../../assets/img.png'
import MostCImg from '../../assets/Metric item.png'

const properties = [
  { title: "Urban Prime Plaza Premiere", label: "MOST CLICKED", image: MostCImg },
  { title: "Urban Prime Plaza Premiere", label: "MOST WATCHLISTED", image: MostWImg },
  { title: "Urban Prime Plaza Premiere", label: "HOTTEST LISTING", image: HotImg, showChat: true },
];

export default function PropertyFeed() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((prop, index) => (
        <FeaturedCard key={index} {...prop} />
      ))}
    </div>
  );
}