// app/page.tsx
import DestinationCard from './components/DestinationCard';
export default function HomePage() {
    const destinations = [
        {
            id: 1,
            name: 'Soléa Resort',
            location: 'Alegria, Cordova, Cebu',
            type: 'Resort, Hotel',
            rating: 5.0,
            imageUrl: '/solea.jpg',
            cardColor: 'bg-blue-950',
        },
        {
            id: 2,
            name: "Biglang Gwapo",
            location: "Dakitan, Cordova, Cebu",
            type: "Barber Shop",
            rating: 5.0,
            imageUrl: "/gwapo.jpg",
            cardColor: 'bg-blue-950',

        },
        {
            id: 3,
            name: "10K Roses",
            location: "Dakitan, Cordova, Cebu",
            type: "Cafe",
            rating: 5.0,
            imageUrl: "/roses.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 4,
            name: "Mr. Diy",
            location: "San Miguel, Cordova, Cebu",
            type: "DIY Store",
            rating: 5.0,
            imageUrl: "/mrdiy.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 5,
            name: "Roro Port",
            location: "Alegria, Cordova, Cebu",
            type: "Ferry Boat Service",
            rating: 5.0,
            imageUrl: "/roro.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 6,
            name: "E-Bike Terminal",
            location: "Bang-bang, Cordova, Cebu",
            type: "E-Bike Service",
            rating: 5.0,
            imageUrl: "/ebike.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 7,
            name: "Bantayan Port",
            location: "Catarman, Cordova, Cebu",
            type: "Ferry boat Service",
            rating: 5.0,
            imageUrl: "/bantayan.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 8,
            name: "Multicab Terminal",
            location: "Bang-bang, Cordova, Cebu",
            type: "Multicab Service",
            rating: 5.0,
            imageUrl: "/multi.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 9,
            name: "Motorkad Terminal",
            location: "Gabi, Cordova, Cebu",
            type: "Motorkad Service",
            rating: 5.0,
            imageUrl: "/cab.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 10,
            name: "Vhire Terminal",
            location: "Bang-bang, Cordova, Cebu",
            type: "Vhire Transport Service",
            rating: 5.0,
            imageUrl: "/vhire.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 11,
            name: "Villa Asela Resort",
            location: "Bang-bang, Cordova, Cebu",
            type: "Resort, Hotel",
            rating: 5.0,
            imageUrl: "/villa.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 12,
            name: "Red Gate Inn",
            location: "Poblacion, Cordova, Cebu",
            type: "Hotel Inn",
            rating: 5.0,
            imageUrl: "/gate.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 13,
            name: "Cordova Home Village",
            location: "Catarman, Cordova, Cebu",
            type: "Resort, Hotel",
            rating: 5.0,
            imageUrl: "/village.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 14,
            name: "Cordova Public Market",
            location: "Poblacion, Cordova, Cebu",
            type: "Public Market",
            rating: 5.0,
            imageUrl: "/mark.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 15,
            name: "Wilson Store",
            location: "Poblacion, Cordova, Cebu",
            type: "School supplies store",
            rating: 5.0,
            imageUrl: "/wil.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 16,
            name: "Bookchigo",
            location: "San-miguel, Cordova, Cebu",
            type: "Book Store",
            rating: 5.0,
            imageUrl: "/book.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 17,
            name: "Wilcon Depot",
            location: "Gabi, Cordova, Cebu",
            type: "Retail Shop",
            rating: 5.0,
            imageUrl: "/wilcon.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 18,
            name: "Gaisano Grandmall",
            location: "Bang-bang, Cordova, Cebu",
            type: "Mall",
            rating: 5.0,
            imageUrl: "/gai.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 19,
            name: "Bike Pro",
            location: "Gabi, Cordova, Cebu",
            type: "Bike Shop",
            rating: 5.0,
            imageUrl: "/Bike.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 20,
            name: "RS design",
            location: "Poblacion, Cordova, Cebu",
            type: "Printing Services",
            rating: 5.0,
            imageUrl: "/rs.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 21,
            name: "Valiants Spa & Body Massage",
            location: "Poblacion, Cordova, Cebu",
            type: "Spa",
            rating: 5.0,
            imageUrl: "/valiant.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 22,
            name: "Empress Beauty Salon and Spa Massage",
            location: "Poblacion, Cordova, Cebu",
            type: "Salon and Spa",
            rating: 5.0,
            imageUrl: "/emp.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 23,
            name: "Mimis Pet Shop",
            location: "Poblacion, Cordova, Cebu",
            type: "Pet Store",
            rating: 5.0,
            imageUrl: "/Mimi.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 24,
            name: "Mangrove Boardwalk",
            location: "Day-as, Cordova, Cebu",
            type: "Seaview",
            rating: 5.0,
            imageUrl: "/board.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 25,
            name: "Bakhaw Paradise",
            location: "Buagsong, Cordova, Cebu",
            type: "Beachside",
            rating: 5.0,
            imageUrl: "/bakhaw.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 26,
            name: "Island Hopping",
            location: "Camolinas, Cordova, Cebu",
            type: "Beachside",
            rating: 5.0,
            imageUrl: "/isla.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 27,
            name: "Cordova Plaza",
            location: "Poblacion, Cordova, Cebu",
            type: "Chill Area",
            rating: 5.0,
            imageUrl: "/plaza.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 28,
            name: "Cascadja",
            location: "Poblacion, Calan New road, Cordova, Cebu",
            type: "Cafe",
            rating: 5.0,
            imageUrl: "/cas.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 29,
            name: "Parola Seaview Restaurant",
            location: "Camolinas, Cordova, Cebu",
            type: "Restaurant",
            rating: 5.0,
            imageUrl: "/paro.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 30,
            name: "McDonalds",
            location: "San-miguel, Cordova, Cebu",
            type: "Fastfood",
            rating: 5.0,
            imageUrl: "/mcdo.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
         {
            id: 31,
            name: "Lantaw Seafoods And Grill",
            location: "Day-as, Cordova, Cebu",
            type: "Seafood Restaurant",
            rating: 5.0,
            imageUrl: "/lantaw.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 32,
            name: "Sungka Native Restaurant",
            location: "Day-as, Cordova, Cebu",
            type: "Restaurant",
            rating: 5.0,
            imageUrl: "/sunka.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        {
            id: 33,
            name: "Joe's Tambayan",
            location: "Poblacion, Cordova, Cebu",
            type: "Entertainment",
            rating: 5.0,
            imageUrl: "/joe.jpg", // Local image
            cardColor: 'bg-blue-950',

        },
        
        
        
    ];

    return (
        <div className="flex flex-col h-full">
            <div className=' border-shadow'>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 auto-rows-max">
                {destinations.map((destination) => (
                    <DestinationCard key={destination.id} destination={destination} />
                ))}
            </div>
            </div>
            {/* Pagination dots */}
            <div className="flex justify-center mt-8 space-x-2">
                <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
                <span className="h-2 w-2 bg-gray-300 rounded-full"></span>
                <span className="h-2 w-2 bg-gray-300 rounded-full"></span>
                <span className="h-2 w-2 bg-gray-300 rounded-full"></span>
            </div>
        </div>
    );
}