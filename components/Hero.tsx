import { Button } from "./ui/button";

import { ArrowTopRightIcon } from "@radix-ui/react-icons";

import AvatarCircles from "./magicui/avatar-circles";
import NumberTicker from "./magicui/number-ticker";

const avatarUrls = [
  "https://avatars.githubusercontent.com/u/16860528",
  "https://avatars.githubusercontent.com/u/20110627",
  "https://avatars.githubusercontent.com/u/106103625",
  "https://avatars.githubusercontent.com/u/59228569",
];

export const Hero = () => {
  return (
    <section>
      <div className=" relative container grid lg:grid-cols-2 place-items-center pl-0 py-12 md:py-20 gap-10">
        <div className="text-center lg:text-start space-y-6">
          <main className="text-5xl md:text-6xl font-bold">
            <h1 className="inline">
              THE DIGITAL{" "}
              <div className="h-11 w-40 inline-block relative bg-gradient-to-r dark:from-transparent dark:to-indigo-700 from-white to-indigo-700 object-right-top">
                <ArrowTopRightIcon className="h-8 w-8 inline-block absolute -top-3 -right-3 text-background bg-foreground rounded-full" />
              </div>
              <span className="inline bg-gradient-to-r from-[#F596D3]  to-[#D247BF] text-transparent bg-clip-text">
                AGENCY
              </span>{" "}
            </h1>{" "}
            FOR{" "}
            <h2 className="inline">
              <span className="inline bg-gradient-to-r from-[#61DAFB] via-[#1fc0f1] to-[#03a3d7] text-transparent bg-clip-text">
                FINEST
              </span>{" "}
              SOLUTIONS
            </h2>
          </main>

          {/* <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
            Take your Business to the next level with our creative solutions.
          </p>

          <div className="space-y-4 md:space-y-0 md:space-x-4">
            <Button className="w-full md:w-1/3">Get Started</Button>
          </div> */}
        </div>

        {/* Hero cards sections */}
        <div className="lg:absolute z-10 lg:-rotate-90 lg:gap-10 lg:right-0">
          {/* <HeroCards /> */}
          <div className="flex justify-center items-center gap-10">
            <div>
              <div className="font-extrabold text-3xl">
                <NumberTicker value={4} />
              </div>
              <div>
                <span className="block">PROJECTS</span> COMPLETED
              </div>
            </div>
            <div>
              <div className="font-extrabold text-3xl">
                <NumberTicker value={3}     />+
              </div>
              <div>
                <span className="block">YEARS</span>EXPERIENCE
              </div>
            </div>
          </div>
        </div>

        {/* Shadow effect */}
        {/* <div className="shadow"></div> */}
      </div>
      <div className="flex gap-4">
        <Button className="gap-2 rounded-full">
          Reviews{" "}
          <ArrowTopRightIcon className="w-6 h-6 p-1 text-background bg-foreground rounded-full" />
        </Button>
        <AvatarCircles numPeople={99} avatarUrls={avatarUrls} />
      </div>
      <div className="grid lg:grid-cols-2 gap-10 py-10">
        <div className="relative h-96 bg-gradient-to-r from-[#61DAFB] via-[#1fc0f1] to-[#03a3d7] rounded-3xl">
        <span className="absolute right-0 p-4 text-xl">
            WORKS{" "}
            <ArrowTopRightIcon className=" h-6 w-6 inline-block -top-3 -right-3 text-background bg-foreground rounded-full" />
          </span>
        </div>
        <div className="h-96 relative bg-gradient-to-r from-[#F596D3]  to-[#D247BF] rounded-3xl lg:-top-16">
          <span className="absolute right-0 p-4 text-xl">
            SERVICES{" "}
            <ArrowTopRightIcon className=" h-6 w-6 inline-block -top-3 -right-3 text-background bg-foreground rounded-full" />
          </span>
        </div>
      </div>
    </section>
  );
};
