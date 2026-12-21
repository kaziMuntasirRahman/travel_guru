const DEFAULT_HOTEL = {
  image: "images/hotel-1.png",
  title: "Light bright airy stylish apt & safe peaceful stay",
  guests: 4,
  bedrooms: 2,
  beds: 2,
  baths: 2,
  amenities: "WiFi Air conditioning Kitchen",
  cancellation: "Cancellation flexibility available",
  rating: 4.9,
  reviews: 20,
  pricePerNight: 34,
  totalPrice: 167,
};

const HotelCart = ({ hotel = DEFAULT_HOTEL }) => {
  return (
    <div className="bg-slate-50 flex justify-between items-center gap-8">
      <img src={hotel.image} alt={hotel.title} loading="lazy" className="h-[188px]" />
      <section className=" flex flex-col gap-3 w-80">
        <h3 className="text-black text-lg font-medium leading-relaxed">{hotel.title}</h3>
        <div className="text-[#6a6a6a] text-base font-normal flex gap-2.5">
          <p>{hotel.guests} guests</p>
          <p>{hotel.bedrooms} bedrooms</p>
          <p>{hotel.beds} beds</p>
          <p>{hotel.baths} baths</p>
        </div>
        <p className="text-[#6a6a6a] text-base font-normal">
          {hotel.amenities}
        </p>
        <p className="text-[#6a6a6a] text-base font-normal">
          {hotel.cancellation}
        </p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 mr-5">
            <img src="images/icons/star_1_.png" alt="star rating" className="w-4" />
            <h3 className="text-black text-sm font-medium">{hotel.rating.toFixed(1)} ({hotel.reviews} reviews)</h3>
          </div>
          <h3 className="text-black text-lg font-medium">${hotel.pricePerNight}/<span className="font-light">night</span></h3>
          <div className="text-[#898989] text-sm font-light">${hotel.totalPrice} total</div>
        </div>

      </section>
    </div>
  );
};

export default HotelCart;
