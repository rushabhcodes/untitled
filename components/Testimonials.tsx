import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface TestimonialProps {
  image: string;
  name: string;
  userName: string;
  comment: string;
}

const testimonials: TestimonialProps[] = [
  {
    image: "https://res.cloudinary.com/dffovm6ig/image/upload/v1733751902/Legalconsultio_uyekru.png",
    name: "Prakash Thakkar",
    userName: "@legalconsultio",
    comment:
      "Working with Devtoniius was an absolute delight! They delivered a beautiful website that exceeded our expectations. The team was professional, communicative, and delivered on time.",
  },
  {
    image: "https://res.cloudinary.com/dffovm6ig/image/upload/v1733752226/he_si6eok.jpg",
    name: "Hardik Mali",
    userName: "@hardik_events",
    comment:
      "The team at Devtonius is incredibly talented and professional. They took the time to understand our needs and delivered a website that perfectly captures our brand. We couldn't be happier with the results!",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold">
        Discover Why
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          {" "}
          People Love{" "}
        </span>
        Devtonius
      </h2>

      <p className="text-xl text-muted-foreground pt-4 pb-8">
        Hear from those who have experienced the transformative power of
        Devtonius firsthand.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 sm:block columns-2  lg:columns-3 lg:gap-6 mx-auto space-y-4 lg:space-y-6">
        {testimonials.map(
          ({ image, name, userName, comment }: TestimonialProps) => (
            <Card
              key={userName}
              className="max-w-md md:break-inside-avoid overflow-hidden"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar>
                  <AvatarImage alt="" src={image} />
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>

                <div className="flex flex-col">
                  <CardTitle className="text-lg">{name}</CardTitle>
                  <CardDescription>{userName}</CardDescription>
                </div>
              </CardHeader>

              <CardContent>{comment}</CardContent>
            </Card>
          )
        )}
      </div>
    </section>
  );
};
