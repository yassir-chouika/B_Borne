import { SectionTitle } from "../UI/SectionTitle";
import { WeaponCard } from "../UI/WeaponCard";
import { weaponsData } from "../../assets/data/weapon";

export const Weapons = () => {
  return (
    <section id="weapons" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="TRICK WEAPONS" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {weaponsData.map((weapon) => (
            <WeaponCard key={weapon.id} weapon={weapon} />
          ))}
        </div>
      </div>
    </section>
  );
};
