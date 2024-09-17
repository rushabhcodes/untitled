import { LogoIcon } from "./Icons";

export const Footer = () => {
  return (
    <footer id="footer">
      <hr className="w-11/12 mx-auto" />
      <section className="grid lg:grid-cols-3 gap-10 py-10">
        <div>
          <div className="font-bold">Find us</div>
          <div>9/501 West Kanti Nagar ,Shahdra ,Delhi - 51</div>
        </div>
        <div>
          <div className="font-bold">Call us</div>
          <div>+91 8287758779 , +91 8882758514</div>
        </div>
        <div>
          <div className="font-bold">Mail us</div>
          <div>info@devtonius.com</div>
        </div>
      </section>

      <hr className="w-11/12   mx-auto" />

      {/* <section className="container py-20 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
        <div className="col-span-full xl:col-span-2">
          <a
            rel="noreferrer noopener"
            href="/"
            className="font-bold text-xl flex"
          >
            <LogoIcon />
            ShadcnUI/React
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Follow US</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Github
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Twitter
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Dribbble
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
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
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">About</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Features
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Pricing
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              FAQ
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Community</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Youtube
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Discord
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="opacity-60 hover:opacity-100"
            >
              Twitch
            </a>
          </div>
        </div>
      </section> */}
      <section className="grid lg:grid-cols-3 gap-10 py-10">
        <div>
          <div className="font-bold text-7xl pb-4">LOGO</div>
          <div>
            Crafting websites and graphic designs for businesses and startups.
            Proudly served 117+ satisfied clients. Follow for our exciting
            startup journey.
          </div>
        </div>
        <div>
          <div className="font-bold">Useful Links</div>
          <div>
            Home about services portfolio Contact About us Our Services Expert
            Team Contact us Latest News
          </div>
        </div>
        <div>
          <div className="font-bold">Follow us</div>
          <div> </div>
        </div>
      </section>
      <hr className="w-11/12   mx-auto" />

      <section className="container pt-5 text-center">
        <h3>
          &copy; 2024 Made with ❤️ by{" "}
          <a
            rel="noreferrer noopener"
            target="_blank"
            href="https://www.linkedin.com/in/rushabh-ganesh-patil/"
            className="text-primary transition-all border-primary hover:border-b-2"
          >
            Rushabh Patil
          </a>
        </h3>
      </section>
    </footer>
  );
};
