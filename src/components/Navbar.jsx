import { navItems } from "../constants/navItems";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg py-3 lg:px-10 sm:py-5 sm:px-5 w-full flex justify-between items-center border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm ">
        <section className="flex justify-between items-center ">
          <div className="flex items-center shrink-0 cursor-pointer group">
            <img src="./favicon.svg" />
            <span className="text-xl font-bold tracking-tight">
              <span>React+</span>
              <span className="text-blue-500">Tailwind</span>
            </span>
          </div>

          <ul className="hidden lg:flex space-x-12 ml-14">
            {navItems.map((item, id) => {
              return (
                <li key={id}>
                  <a
                    href={item.href}
                    className="font-md text-gray-300 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center justify-center space-x-12">
            <a href="#" className="border border-white py-2 px-3 rounded-md">
              Sign In
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
            >
              Create an account
            </a>
          </div>
        </section>
      </div>
    </nav>
  );
};

export default Navbar;
