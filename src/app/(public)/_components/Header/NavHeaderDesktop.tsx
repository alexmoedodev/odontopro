//Imports React
import Link from "next/link";

//Imports Data NavHeader
import { navItemHeader } from "@/src/data/navItemHeader";

const NavHeaderDesktop = () => {
  return (
    <nav>
      <ul className="flex items-center justify-center gap-4">
        {navItemHeader.map((nav, index) => (
          <li key={index}>
            <Link href={nav.href} 
            title={nav.title}
            className="text-gray-500 duration-300 sm:text-lg hover:text-emerald-500">
              {nav.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavHeaderDesktop;
