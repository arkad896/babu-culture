import MenuCard, { MenuItem } from "./menu-card";

const menuItems: MenuItem[] = [
  { id: 1, name: "Kosha Mangsho", desc: "Slow-cooked mutton in dark, rich gravy.", price: "₹650", backContent: "Signature Delicacy" },
  { id: 2, name: "Bhetki Paturi", desc: "Mustard-marinated fish steamed in banana leaves.", price: "₹550", backContent: "Fresh River Catch" },
  { id: 3, name: "Daab Chingri", desc: "Prawns cooked inside a tender coconut.", price: "₹750", backContent: "Authentic Coastal Flavor" },
  { id: 4, name: "Luchi & Cholar Dal", desc: "Deep-fried puffed bread with Bengal gram.", price: "₹250", backContent: "Classic Breakfast" },
  { id: 5, name: "Golda Chingri Malaikari", desc: "Jumbo prawns in rich coconut milk gravy.", price: "₹850", backContent: "Royal Feast" },
  { id: 6, name: "Mutton Dakbungalow", desc: "Rustic country-style mutton curry with egg.", price: "₹600", backContent: "Heritage Recipe" },
  { id: 7, name: "Aloo Posto", desc: "Potatoes cooked in creamy poppy seed paste.", price: "₹300", backContent: "Vegetarian Essential" },
  { id: 8, name: "Mishti Doi", desc: "Classic sweetened artisanal yogurt.", price: "₹150", backContent: "Perfect Finale" },
];

export default function MenuBento() {
  return (
    <section id="menu" className="bg-[#E8AF30] text-[#0F0F0F] py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif text-[#991B1B] mb-16 border-b border-[#0F0F0F] pb-8">
          The Babu's Table
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {menuItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
