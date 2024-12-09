import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

enum PopularPlanType {
  NO = 0,
  YES = 1,
}

interface PricingProps {
  title: string;
  popular: PopularPlanType;
  price: number;
  description: string;
  buttonText: string;
  benefitList: string[];
}

const pricingList: PricingProps[] = [
  {
    title: "Essential",
    popular: 0,
    price: 45,
    description: "Ideal for personal blogs and small business websites.  ",
    buttonText: "Get Started",
    benefitList: [
      "5 GB Storage",
      "5 Professional Business Emails",
      "Bandwidth : 50 GB/month",
      "SSL Certificate Included",
      "Basic Customer Care Support",
    ],
  },
  {
    title: "Professional",
    popular: 1,
    price: 58,
    description: "Perfect for expanding businesses and high-traffic websites.",
    buttonText: "Contact Us",
    benefitList: [
      "10 GB Storage",
      "10 Professional Business Emails",
      "Bandwidth : 200 GB/month",
      "SSL Certificate Included",
      "Priority Customer Care Support",
    ],
  },
  {
    title: "Enterprise",
    popular: 0,
    price: 89,
    description: "Ideal for large E-Commerce requiring maximum performance.",
    buttonText: "Contact US",
    benefitList: [
      "25 GB Storage",
      "25 Professional Business Emails",
      "Bandwidth : Unlimited",
      "Enhanced SSL Security",
      "24/7 Premium Customer Care Support",
    ],
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center">
        Discover Our
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          {" "}
          Web Hosting{" "}
        </span>
        Plans and Pricing
      </h2>
      <h3 className="text-xl text-center text-muted-foreground pt-4 pb-8">
        Explore our comprehensive web hosting plans and competitive pricing for
        seamless online success.
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingList.map((pricing: PricingProps) => (
          <Card
            key={pricing.title}
            className={
              pricing.popular === PopularPlanType.YES
                ? "drop-shadow-xl shadow-black/10 dark:shadow-white/10"
                : ""
            }
          >
            <CardHeader>
              <CardTitle className="flex item-center justify-between">
                {pricing.title}
                {pricing.popular === PopularPlanType.YES ? (
                  <Badge variant="secondary" className="text-sm text-primary">
                    Most popular
                  </Badge>
                ) : null}
              </CardTitle>
              <div>
                <span className="text-3xl font-bold">₹{pricing.price}</span>
                <span className="text-muted-foreground"> /month</span>
              </div>

              <CardDescription>{pricing.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <Link
                href={`https://wa.me/+919764934519?text=Hello%21%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20your%20services.%20Could%20you%20provide%20me%20with%20more%20details%3F`}
              >
                <Button className="w-full">{pricing.buttonText}</Button>
              </Link>
            </CardContent>

            <hr className="w-4/5 m-auto mb-4" />

            <CardFooter className="flex">
              <div className="space-y-4">
                {pricing.benefitList.map((benefit: string) => (
                  <span key={benefit} className="flex">
                    <Check className="text-green-500" />{" "}
                    <h3 className="ml-2">{benefit}</h3>
                  </span>
                ))}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};
