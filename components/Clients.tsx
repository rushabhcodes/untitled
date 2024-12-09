import Image from "next/image";
interface ClientProps {
  icon: JSX.Element;
  name: string;
}

const clients: ClientProps[] = [
  {
    icon: (
      <Image
        src={
          "https://res.cloudinary.com/dffovm6ig/image/upload/v1733751902/Legalconsultio_uyekru.png"
        }
        alt={""}
        width={"75"}
        height={"75"}
      ></Image>
    ),
    name: "Legalconsultio",
  },
  {
    icon: (
      <Image
        src={
          "https://res.cloudinary.com/dffovm6ig/image/upload/v1733752226/he_si6eok.jpg"
        }
        alt={""}
        width={"75"}
        height={"75"}
      ></Image>
    ),
    name: "Hardik Events",
  },
];

export const Clients = () => {
  return (
    <section id="clients" className="container pt-24 sm:py-32">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-8 text-primary ">
        Our Clients
      </h2>

      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
        {clients.map(({ icon, name }: ClientProps) => (
          <div key={name} className="flex items-center gap-1">
            <div>{icon}</div>
            <h3 className="text-2xl font-bold">{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};
