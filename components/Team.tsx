import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Facebook, Instagram, Linkedin, Twitter, Github } from "lucide-react";

interface TeamProps {
  imageUrl: string;
  name: string;
  position: string;
  socialNetworks: SociaNetworkslProps[];
  about?: string;
}

interface SociaNetworkslProps {
  name: string;
  url: string;
}

const teamList: TeamProps[] = [
  {
    imageUrl: "https://github.com/harm04.png",
    name: "Harsh Mali",
    position: "Product Manager",
    socialNetworks: [
      {
        name: "Github",
        url: "https://github.com/harm04",
      },
      {
        name: "Twitter",
        url: "https://x.com/Harm_Mali",
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/harsh-mali-b5399a2a7/",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/_harm04/profilecard/",
      },
    ],
    about:
      "Harsh oversees product planning, ensuring every product meets customer needs and company goals.",
  },
  {
    imageUrl: "https://github.com/devesh36.png",
    name: "Devesh Rathod",
    position: "Founder",
    socialNetworks: [
      {
        name: "Github",
        url: "https://github.com/devesh36",
      },
      {
        name: "Twitter",
        url: "https://x.com/devesh__31",
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/devesh-rathod-3a680024a/",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/_devesh_rathod_/",
      },
    ],
    about:
      "Devesh is the visionary founder of Devtonius, passionate about solving real-world problems through innovation.",
  },
  {
    imageUrl: "https://github.com/rushabhcodes.png",
    name: "Rushabh Patil",
    position: "Tech Lead",
    socialNetworks: [
      {
        name: "Github",
        url: "https://github.com/rushabhcodes",
      },
      {
        name: "Twitter",
        url: "https://twitter.com/rushabhstwt",
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/rushabh-ganesh-patil/",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/rushabhsig",
      },
    ],
    about:
      "Rushabh leads the tech team, ensuring scalable and high-performing applications are built.",
  },
  {
    imageUrl: "https://github.com/greeshhma.png",
    name: "Greeshma Raut",
    position: "Frontend Developer",
    socialNetworks: [
      {
        name: "Github",
        url: "https://github.com/greeshhma",
      },
      {
        name: "Twitter",
        url: "https://twitter.com/greeshhma_",
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/greeshma-raut-41344b333",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/_greeshhma._",
      },
    ],
    about:
      "Greeshma is a frontend developer, creating visually appealing and user-friendly interfaces.",
  },
  {
    imageUrl: "https://github.com/Nueralinkk.png",
    name: "Ankit Purohit",
    position: "Marketing Head",
    socialNetworks: [
      {
        name: "Github",
        url: "https://github.com/Nueralinkk",
      },
      {
        name: "Twitter",
        url: "https://x.com/iamcool27835150",
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/purohit-ankit-377b582b4",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/ankit_.purohit",
      },
    ],
    about:
      "Ankit is a dynamic marketing professional, excelling at building brand strategies, engaging audiences, and driving growth through innovative campaigns.",
  },
];

export const Team = () => {
  const socialIcon = (iconName: string) => {
    switch (iconName) {
      case "Linkedin":
        return <Linkedin size="20" />;

      case "Facebook":
        return <Facebook size="20" />;

      case "Instagram":
        return <Instagram size="20" />;
      case "Github":
        return <Github size="20" />;
      case "Twitter":
        return <Twitter size="20" />;
    }
  };

  return (
    <section id="team" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold">
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Our Dedicated{" "}
        </span>
        Crew
      </h2>

      <p className="mt-4 mb-10 text-xl text-muted-foreground">
        Meet the passionate minds driving innovation and excellence at
        Devtonius.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3  gap-8 gap-y-10">
        {teamList.map(
          ({ imageUrl, name, position, socialNetworks, about }: TeamProps) => (
            <Card
              key={name}
              className="bg-muted/50 relative mt-8 flex flex-col justify-center items-center"
            >
              <CardHeader className="mt-8 flex justify-center items-center pb-2">
                <img
                  src={imageUrl}
                  alt={`${name} ${position}`}
                  className="absolute -top-12 rounded-full w-24 h-24 aspect-square object-cover"
                />
                <CardTitle className="text-center">{name}</CardTitle>
                <CardDescription className="text-primary">
                  {position}
                </CardDescription>
              </CardHeader>

              <CardContent className="text-center pb-2">
                <p>{about}</p>
              </CardContent>

              <CardFooter>
                {socialNetworks.map(({ name, url }: SociaNetworkslProps) => (
                  <div key={name}>
                    <a
                      rel="noreferrer noopener"
                      href={url}
                      target="_blank"
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })}
                    >
                      <span className="sr-only">{name} icon</span>
                      {socialIcon(name)}
                    </a>
                  </div>
                ))}
              </CardFooter>
            </Card>
          )
        )}
      </div>
    </section>
  );
};
