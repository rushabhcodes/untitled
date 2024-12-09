import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question:
      "What makes your agency different from other startup development agencies?",
    answer:
      "We stand out by offering comprehensive support. We go beyond just website or app development, providing services like legal guidance, marketing branding, and ongoing growth strategies. We're your one-stop shop for success!",
    value: "item-1",
  },
  {
    question: "What stage of startups do you typically work with?",
    answer:
      "We welcome startups at all stages! From ideation and validation to launch and growth, we tailor our services to your specific needs.",
    value: "item-2",
  },
  {
    question: "What kind of websites and applications do you develop?",
    answer:
      "We have expertise across various platforms and technologies, building everything from e-commerce websites and mobile apps to custom software solutions.",
    value: "item-3",
  },
  {
    question: "How do you help me market and brand my startup effectively?",
    answer:
      "We create tailored marketing strategies based on your target audience and goals. This includes branding development, social media management, content marketing, and paid advertising campaigns.",
    value: "item-4",
  },
  {
    question: "How do you communicate and collaborate with your clients?",
    answer:
      "We believe in open communication and transparency. We assign dedicated project managers and utilize collaboration tools to keep you informed and involved throughout the process.",
    value: "item-5",
  },
  {
    question: "How much does it cost to work with your agency?",
    answer:
      "The cost depends on your specific needs and chosen services. We offer transparent pricing models and provide detailed proposals before work begins.",
    value: "item-5",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Frequently Asked{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Questions
        </span>
      </h2>

      <Accordion type="single" collapsible className="w-full AccordionRoot">
        {FAQList.map(({ question, answer, value }: FAQProps) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>

            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <h3 className="font-medium mt-4">
        Still have questions?{" "}
        <Link
          rel="noreferrer noopener"
          className="text-primary transition-all border-primary hover:border-b-2"
          href={`https://wa.me/+919764934519?text=Hello%21%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20your%20services.%20Could%20you%20provide%20me%20with%20more%20details%3F`}
        >
          Contact us
        </Link>
      </h3>
    </section>
  );
};
