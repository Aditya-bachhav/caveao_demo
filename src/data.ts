export const product = {
  name: "CAVE Air-Orienter",
  price: 18999,
  summary:
    "A wall-mounted cooler that uses water to cool fresh air and refills itself automatically.",
  centre:
    "Maher Homes 2, Near Club 07, Maher Street, VIP Road, Shela, Ahmedabad, Gujarat 380058",
  directions: "https://maps.google.com/?q=Maher+Homes+2+Shela+Ahmedabad",
  tel: "+91 9426 044845",
  email: "info@caveao.com",
  whatsapp: "https://wa.me/919426044845",
  booking:
    "CAVE credits the ₹24 slot fee toward a final order. The team confirms the booking within 24 hours. Ask the team how long the demonstration lasts.",
  power:
    "CAVE’s calculator uses 150 W. Its comparison table lists about 180 W. Both are estimates. Confirm rated power with CAVE.",
  slots: [
    "10 am – 12 pm",
    "12 pm – 2 pm",
    "2 pm – 4 pm",
    "4 pm – 6 pm",
    "6 pm – 8 pm",
  ],
};
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
export const money = (n: number) => rupees.format(n);
export const nav = [
  ["overview", "Overview"],
  ["technology", "Technology"],
  ["savings", "Savings"],
  ["compare", "Compare"],
  ["faqs", "FAQs"],
];
export const menuLinks = [
  ...nav.slice(0, 2),
  ["gallery", "Gallery"],
  ...nav.slice(2),
  ["contact", "Contact"],
];
export const social = [
  ["Instagram", "https://www.instagram.com/caveao/"],
  ["YouTube", "https://www.youtube.com/@Caveao"],
  ["Facebook", "https://www.facebook.com/caveao.company/"],
  ["X", "https://x.com/Caveao_com"],
];
export const policies = [
  ["Terms", "terms"],
  ["Privacy", "privacy"],
  ["Refund & return", "refund-policy"],
  ["Shipping", "shipping-policy"],
];
export const chapters = [
  [
    "Air movement",
    "How fresh air reaches you",
    "The Air-Orienter draws in fresh air and circulates it across the room. CAVE calls this multidirectional movement 3D airflow.",
  ],
  [
    "Evaporative cooling",
    "Why dry air cools faster",
    "As water evaporates, it absorbs heat from the passing air. The cooled air enters your room. Drier air allows more water to evaporate, so humidity matters.",
  ],
  [
    "Everyday comfort",
    "A tank that tops itself up",
    "The automatic refill system replenishes water as the cooler runs. Ask CAVE where to connect the water supply in your home.",
  ],
];
export const facts = [
  ["3D", "Air circulation", "Moves cooled air across the room."],
  ["0", "Refrigerants", "Water provides the cooling effect."],
  ["Auto", "Water refill", "Keeps the tank topped up during use."],
];
export const gallery = [
  [
    "room",
    "Living room",
    "Design study",
    "Air-Orienter between sunlit teak windows above a low table",
  ],
  [
    "living",
    "Family space",
    "CAVE room concept",
    "White Air-Orienter above a sofa between two windows",
  ],
  [
    "installation",
    "By the window",
    "CAVE installation",
    "Installed unit beside a curtained window and sofa",
  ],
];
export const reviews = [
  [
    "After using two CAVE Air-Orienter coolers (living and dining) for a full year, we’ve finally reclaimed our common areas.",
    "Verified Owner",
    "1-year user",
  ],
  [
    "Would have loved it even quieter, but with the power it packs, I’m happy to enjoy the cool air with the gentle background buzz.",
    "Arjun K.",
    "Designer, Bengaluru",
  ],
];
export const compare = [
  [
    "Cooling",
    "Water evaporation with 3D air circulation",
    "Water evaporation with a fan",
    "Compressor and refrigerant",
  ],
  [
    "Electricity",
    "150 W example. CAVE also lists ~180 W.",
    "Varies with fan and pump size",
    "1,500 W example. Load varies with settings.",
  ],
  [
    "Water",
    "Automatic refill",
    "Manual tank or supply line, depending on model",
    "Typically no refill. Needs condensate drainage.",
  ],
  [
    "Installation",
    "Wall or window mounting. Check site fit with CAVE.",
    "Portable or fixed, depending on model",
    "Split systems need indoor and outdoor units.",
  ],
  [
    "Best conditions",
    "Drier, ventilated rooms",
    "Drier, ventilated rooms",
    "Enclosed rooms, including in humid weather",
  ],
  [
    "Routine care",
    "Clean filters and tank",
    "Clean tank and check cooling pads",
    "Clean filters and service the system",
  ],
];
export const questions = [
  [
    "How does the Air-Orienter work?",
    "It uses water evaporation to cool fresh air and circulates that air through your room. The cooling effect depends on the air temperature and humidity.",
  ],
  ["How much power does it use?", product.power],
  [
    "Will it work in humid weather?",
    "CAVE recommends dry to moderately humid conditions. As humidity rises, evaporation slows down. An AC can remove moisture, while an evaporative cooler adds it.",
  ],
  [
    "Does it need water?",
    "Yes. The Air-Orienter has automatic water refilling. Check the water supply requirements with CAVE before installation.",
  ],
  [
    "Where can I install it?",
    "CAVE shows wall and window installations. Ask the team to check your opening, ventilation, power and water connections before ordering.",
  ],
  [
    "How do I maintain it?",
    "Clean the filters and water tank regularly, following the instructions in the product manual. Contact CAVE for service advice.",
  ],
  [
    "How do I arrange a demonstration?",
    product.booking + " Contact CAVE directly for a real appointment.",
  ],
  [
    "Where is the demo centre?",
    product.centre + ". Please call before travelling.",
  ],
];
export type Flow = "photo" | "demo" | "buy" | "menu";
export type Open = (flow: Flow) => void;
export const defaults = [8, 8, 180, 1500, 150];
export const fields = [
  ["Daily usage", "h", 1, 24, 1],
  ["Electricity tariff", "₹/kWh", 1, 20, 0.1],
  ["Usage days per year", "days", 1, 365, 1],
  ["AC power", "W", 1, 99999, 1],
  ["CAVE power", "W", 1, 99999, 1],
] as const;
export function calculate([hours, tariff, days, ac, cave]: number[]) {
  const daily = (w: number) => (w / 1000) * hours * tariff;
  const diff = daily(ac) - daily(cave);
  return {
    ac: daily(ac) * 30,
    cave: daily(cave) * 30,
    month: diff * 30,
    year: diff * days,
    percent: ((ac - cave) / ac) * 100,
  };
}
