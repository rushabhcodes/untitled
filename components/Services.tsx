import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { MagnifierIcon, WalletIcon, ChartIcon } from "./Icons";

interface ServiceProps {
  title: string;
  description: string;
  icon: JSX.Element;
}

const serviceList: ServiceProps[] = [
  {
    title: "Website Development",
    description:
      "Creating visually appealing and user-centered designs that ensure seamless and engaging user experiences.",
    icon: <ChartIcon />,
  },
  {
    title: "App Development",
    description:
      "Building intuitive and scalable mobile and web applications tailored to meet your business needs.",
    icon: <WalletIcon />,
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Boosting your online presence with result-oriented strategies that improve search rankings and drive organic traffic.",
    icon: <MagnifierIcon />,
  },
  {
    title: "UI/UX Design",
    description:
      "Creating visually appealing and user-centered designs that ensure seamless and engaging user experiences.",
    icon: <ChartIcon />,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Crafting customized e-commerce platforms to simplify online transactions and maximize sales.",
    icon: <WalletIcon />,
  },
  {
    title: "Web Hosting",
    description:
      "Providing reliable, secure, and high-performance hosting solutions to keep your websites and applications online 24/7.",
    icon: <MagnifierIcon />,
  },
];

export const Services = () => {
  return (
    <section id="services" className="container py-24 sm:py-32">
      <div className=" gap-8 place-items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
              Client-Centric{" "}
            </span>
            Services
          </h2>

          <p className="text-muted-foreground text-xl mt-4 mb-8 "></p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceList.map(({ icon, title, description }: ServiceProps) => (
              <Card key={title}>
                <CardHeader className="space-y-1 flex md:flex-row justify-start items-start gap-4">
                  <div className="mt-1 bg-primary/20 p-1 rounded-2xl">
                    {icon}
                  </div>
                  <div>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription className="text-md mt-2">
                      {description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* <Image
          src={cubeLeg}
          className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
          alt="About services"
        /> */}
      </div>
    </section>
  );
};
