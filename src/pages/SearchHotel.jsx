import { useMemo, useState } from "react";
import HotelCart from "../component/HotelCart";
import Navbar from "../component/Navbar";

const hotels = [
  {
    id: 1,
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
  },
  {
    id: 2,
    image: "images/hotel-1.png",
    title: "Cozy sea-view room steps away from the beach",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    amenities: "WiFi Air conditioning Breakfast",
    cancellation: "Free cancellation before check-in",
    rating: 4.7,
    reviews: 48,
    pricePerNight: 28,
    totalPrice: 140,
  },
  {
    id: 3,
    image: "images/hotel-1.png",
    title: "Spacious family suite with balcony and ocean view",
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 2,
    amenities: "WiFi Air conditioning Kitchen Pool",
    cancellation: "Cancellation flexibility available",
    rating: 4.8,
    reviews: 35,
    pricePerNight: 52,
    totalPrice: 260,
  },
];

const SearchHotel = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recommended");
  const [minGuests, setMinGuests] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const visibleHotels = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = hotels.filter((hotel) => {
      const matchesSearch =
        !query ||
        `${hotel.title} ${hotel.amenities}`.toLowerCase().includes(query);
      const matchesPrice = maxPrice === 0 || hotel.pricePerNight <= maxPrice;
      return matchesSearch && hotel.guests >= minGuests && matchesPrice;
    });
    if (sort === "price-asc") {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sort === "rating-desc") {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    return filtered;
  }, [search, sort, minGuests, maxPrice]);

  return (
    <div className="w-screen h-screen overflow-x-hidden bg-white pb-8">
      <Navbar
        showSearch={false}
        lightTheme={true}
        background={false}
        absolutePosition={false}
      />
      <div className="mx-[135px] h-[2px] bg-[#d1d1d1] mb-5 flex" />
      <section className="w-full px-[135px] flex gap-14 justify-evenly items-center">
        <div id="left">
          <p className="text-[#2b2b2b] text-base font-normal">{visibleHotels.length} stays Apr 13-17 3 guests</p>
          <h3 className="text-black text-2xl font-bold mb-7 mt-2">Stay in Cox&apos;s Bazar</h3>
          <div className="flex gap-3 mb-7">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stays by name or amenity"
              className="input input-bordered flex-1"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="select select-bordered"
              aria-label="Sort stays by price"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating-desc">Top rated</option>
            </select>
            <select
              value={minGuests}
              onChange={(e) => setMinGuests(Number(e.target.value))}
              className="select select-bordered"
              aria-label="Minimum guests"
            >
              <option value={0}>Any guests</option>
              <option value={2}>2+ guests</option>
              <option value={4}>4+ guests</option>
              <option value={6}>6+ guests</option>
            </select>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="select select-bordered"
              aria-label="Maximum price per night"
            >
              <option value={0}>Any price</option>
              <option value={30}>Up to $30/night</option>
              <option value={40}>Up to $40/night</option>
              <option value={60}>Up to $60/night</option>
            </select>
            {(search || sort !== "recommended" || minGuests > 0 || maxPrice > 0) && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setSearch("");
                  setSort("recommended");
                  setMinGuests(0);
                  setMaxPrice(0);
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          <div id="content" className="flex flex-col gap-11">
            {visibleHotels.length === 0 ? (
              <p className="text-[#6a6a6a] text-base">No stays match your filters. Try a different search or clear the filters.</p>
            ) : (
              visibleHotels.map((hotel) => (
                <HotelCart key={hotel.id} hotel={hotel} />
              ))
            )}
          </div>
        </div>
        <div id="map" className="w-[500px] h-full mt-auto rounded-[13px]">
          <img src="https://via.placeholder.com/500x702" alt="Map of stays in Cox&apos;s Bazar" />
        </div>
      </section>
    </div>
  );
};

export default SearchHotel;

// { showSearch, lightTheme, background, absolutePosition }
