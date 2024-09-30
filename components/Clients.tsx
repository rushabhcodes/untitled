import { Radar } from "lucide-react";
import Image from "next/image";
import legalconsultion from "@/assets/Legalconsultio.png";
interface ClientProps {
  icon: JSX.Element;
  name: string;
}

const clients: ClientProps[] = [
  {
    icon: <Image src={legalconsultion} alt={""} width={"75"} height={"75"}></Image>,
    name: "Legalconsultio",
  },
  {
    icon: <Radar size={34} />,
    name: "Hardik Events",
  },
  {
    icon: <Radar size={34} />,
    name: "DocShare",
  },
  
];

export const Clients = () => {
  return (
    <section
      id="sponsors"
      className="container pt-24 sm:py-32"
    >
      <h2 className="text-center text-md lg:text-4xl font-bold mb-8 text-primary ">
        Our Clients
      </h2>

      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
        {clients.map(({ icon, name }: ClientProps) => (
          <div
            key={name}
            className="flex items-center gap-1"
          >
            <span>{icon}</span>
            <h3 className="text-2xl font-bold">{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};
