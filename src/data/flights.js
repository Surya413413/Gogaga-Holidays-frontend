import indigo from "../assets/indigo.png";
import airindia from "../assets/airindia.png";


export const departureFlights = [
  {
    airline: "Air India",
    flightNo: "IX 2879 TC",
    depart: "11:30",
    arrive: "18:55",
    from: "HYD",
    to: "GOX",
    duration: "04h 30m",
    price: "105,300",
    logo: airindia,
    selected: true
  },
  {
    airline: "Indigo",
    flightNo: "6E 426",
    depart: "20:50",
    arrive: "06:20",
    from: "HYD",
    to: "GOX",
    duration: "09h 30m",
    price: "13,300",
    logo: indigo
  },
  {
    airline: "Star Air",
    flightNo: "S5 210",
    depart: "09:50",
    arrive: "17:55",
    from: "HYD",
    to: "GOX",
    duration: "08h 25m",
    price: "13,300",
    logo: indigo

  }
];

export const returnFlights = [...departureFlights];


