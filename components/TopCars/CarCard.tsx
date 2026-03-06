'use client';

interface CarFeature {
  icon: string;
  label: string;
}

interface CarCardProps {
  name: string;
  image: string;
  type: string;
  price: number;
  features: CarFeature[];
  rating?: number;
  reviews?: number;
}

const CarCard: React.FC<CarCardProps> = ({ name, image, type, price, features, rating = 4.8, reviews = 128 }) => {
  const stars = Math.round(rating);

  return (
    <div className="rounded-2xl bg-gray-100 shadow-2xl transition duration-300 ease-in-out overflow-hidden min-h-[500px]">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain"
        />
        <span className="absolute top-3 right-3 bg-indigo-500 text-white text-xs px-2 py-1 rounded-full shadow">
          {type}
        </span>
        {/* ── Review & stars tag — bottom border of image ── */}
        <div
          className="absolute -bottom-[13px] right-2 bg-[#5b71a3] flex items-center px-3 py-1 rounded-[0.5rem] "
          
        >
          <span className="text-sm tracking-wide" style={{ color: '#fbbf24', letterSpacing: '2px' }}>
            {'★'}
          </span>
          <span className="text-white text-xs font-semibold">{rating} ( {reviews} reviews )</span>
        </div>
      </div>

      <div className="p-5 mt-3 flex flex-col justify-between relative min-h-[250px]">
        <h2 className="text-xl font-semibold text-gray-800 text-center mb-4">
          {name}
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-4 text-gray-700 text-sm mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="material-icons-sharp text-[24px] text-indigo-500">
                {feature.icon}
              </span>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-20 right-5 text-right">
          <span className="text-indigo-600 font-bold text-2xl">${price}</span>
          <span className="text-gray-600 text-base">/day</span>
        </div>

        <button className="cursor-pointer mt-auto w-full bg-[linear-gradient(135deg,_#5161ce_0%,_#7c85e6_100%)] text-white rounded-md py-2 font-semibold hover:scale-105 transition-all duration-300 ease-in-out">
          Reserve Now
        </button>

      </div>
    </div>
  );
};
export default CarCard;