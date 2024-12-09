import Link from "next/link";
import { LogoIcon } from "./Icons";

export const Footer = () => {
  return (
    <footer className="container" id="footer">
      <hr className="w-11/12   mx-auto" />

      <section className="container py-20 grid md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
        <div className="col-span-full xl:col-span-2 flex flex-col">
          <LogoIcon />
          <div>
            Crafting websites and graphic designs for businesses and startups.
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Follow US</h3>
          <div>
            <Link
              rel="noreferrer noopener"
              href="https://www.instagram.com/devtonius/"
              className="opacity-60 hover:opacity-100"
            >
              Instagram
            </Link>
          </div>

          {/* <div>
            <Link
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Twitter
            </Link>
          </div> */}

          {/* <div>
            <Link
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Dribbble
            </Link>
          </div> */}
        </div>

        {/* <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Platforms</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Web
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Mobile
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Desktop
            </a>
          </div>
        </div> */}

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Useful Links</h3>
          <div>
            <Link
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Features
            </Link>
          </div>

          <div>
            <Link
              rel="noreferrer noopener"
              href="#pricing"
              className="opacity-60 hover:opacity-100"
            >
              Pricing
            </Link>
          </div>

          <div>
            <Link
              rel="noreferrer noopener"
              href="#faq"
              className="opacity-60 hover:opacity-100"
            >
              FAQ
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Community</h3>
          {/* <div>
            <Link
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Youtube
            </Link>
          </div> */}

          <div>
            <Link
              rel="noreferrer noopener"
              href="https://discord.gg/UwmUS9xKsF"
              className="opacity-60 hover:opacity-100"
            >
              Discord
            </Link>
          </div>

          {/* <div>
            <Link
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Twitch
            </Link>
          </div> */}
        </div>
      </section>
      <hr className="w-11/12 mx-auto" />
      <section className="container justify-center grid lg:grid-cols-3 gap-10 py-10">
        <div>
          <div className="font-bold">Find us</div>
          <div>Dahanu Agar, Maharashtra, India</div>
        </div>
        <div>
          <div className="font-bold">Call us</div>
          <div>+91 9764934519</div>
        </div>
        <div>
          <div className="font-bold">Mail us</div>
          <div>devtonius@gmail.com</div>
        </div>
      </section>

      <hr className="w-11/12   mx-auto" />

      <section className="container pt-5 text-center">
        <h3>
          &copy; 2024 Made with ❤️ by{" "}
          <Link
            rel="noreferrer noopener"
            target="_blank"
            href="https://github.com/rushabhcodes"
            className="text-primary transition-all border-primary hover:border-b-2"
          >
            Devtonius Team
          </Link>
        </h3>
      </section>
    </footer>
  );
};
