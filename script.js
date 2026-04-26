const cinemaSeats = [
  { seatNo: "A1", isBooked: true, price: 150 },
  { seatNo: "A2", isBooked: false, price: 150 },
  { seatNo: "A3", isBooked: false, price: 200 }, // Premium Seat
  { seatNo: "B1", isBooked: true, price: 150 },
];

const movieInfo = { movieName: "Interstellar", time: "6:00 PM" };

let availableSeats = cinemaSeats.filter((check) => check.isBooked === false);
let expectedRevenue = availableSeats.reduce((acc, checkPrice) => {
  return acc + checkPrice.price;
}, 0);
let hasPremiumSeatsAvailable = availableSeats.some((val) => val.price > 150);

let bookingReport = {
  ...movieInfo,
  emptySeatsCount: availableSeats.length,
  totalExpectedRevenue: expectedRevenue,
  premiumAvailable: hasPremiumSeatsAvailable,
};
console.log(bookingReport);
