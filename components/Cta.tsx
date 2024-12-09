import Link from "next/link";
import { Button } from "./ui/button";

export const Cta = () => {
  return (
    <section id="cta" className="bg-muted/50 py-16 my-24 sm:my-32">
      <div className="container lg:grid lg:grid-cols-2 place-items-center">
        <div className="lg:col-start-1">
          <h2 className="text-3xl md:text-4xl font-bold ">
            All Your
            <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
              {" "}
              Ideas & Concepts{" "}
            </span>
            Into Reality
          </h2>
          <p className="text-muted-foreground text-xl mt-4 mb-8 lg:mb-0">
            Unlock the full potential of your ideas with a seamless interface
            that combines innovation, efficiency, and creativity in one place.
            Experience the future of design and development today.
          </p>
        </div>

        <div className="space-y-4 lg:col-start-2">
          <Link
            href={`https://wa.me/+919764934519?text=Hello%21%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20your%20services.%20Could%20you%20provide%20me%20with%20more%20details%3F`}
          >
            <Button className="w-full md:mr-4 md:w-auto">Contact</Button>
          </Link>
          <Link href={"#services"}>
            <Button variant="outline" className="w-full md:w-auto">
              View all services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
