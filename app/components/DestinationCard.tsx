import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Destination {
  id: number;
  name: string;
  location: string;
  type: string;
  rating: number;
  imageUrl: string;
  slug?: string;
  cardColor?: string;
}

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const detailsPath = destination.slug ? `/destinations/${destination.slug}` : `/destinations/${destination.id}`;
  const cardBgClass = destination.cardColor || 'bg-white';
  const primaryColorClass = 'text-blue-500 border-blue-500 hover:bg-blue-50';

  return (

    <div className={`Destinations flex flex-col rounded-xl shadow-lg overflow-hidden ${cardBgClass}`}>
      <div className="relative w-full h-36 sm:h-40 flex-shrink-0">
        <Image
          src={destination.imageUrl}
          alt={destination.name}
          fill={true}
          style={{ objectFit: 'cover' }}
          className="rounded-t-xl"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
        {/* Type Badge */}
        {/* Note: The Figma image badge uses a deep blue/teal. Updated from blue-500 to a slightly darker shade. */}
        <span className="absolute top-2 right-2 text-xs px-5 py-1 bg-teal-600 text-white font-medium rounded-full shadow-md">{destination.type}</span>
      </div>
      <div className="p-3 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-base font-semibold text-white-800 truncate mb-1">{destination.name}</h3>
          <p className="text-xs text-white-500 mb-3 truncate">{destination.location}</p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
          <div className="flex items-center space-x-1 text-sm font-bold text-yellow-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            <span>{destination.rating.toFixed(1)}</span>
          </div>
        </div>
        {/* View Details Link - uses the primaryColorClass */}
        <Link
          href={detailsPath}
          // 3. Apply the dynamic color classes here
          className={`mt-3 w-full flex items-center justify-center space-x-2 py-1.5 px-3 border rounded-lg text-sm transition-colors duration-200 ${primaryColorClass}`}
        >
          <span>View Details</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;