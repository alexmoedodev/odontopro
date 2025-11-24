import Link from "next/link";
import { navItemHeader } from "@/src/data/navItemHeader";
import { Button } from "@/src/components/ux/Button";
import { ButtonLink } from "@/src/components/ux/ButtonLink";

type NavHeaderMoblieProps = {
  isOpen: boolean;
  closeModal: () => void;
};

export const NavHeaderMoblie = ({
  isOpen,
  closeModal,
}: NavHeaderMoblieProps) => {
  return (
    
    
    <div
    className={`
      fixed inset-0 z-10 bg-black/60 
        transition-opacity duration-300 ease-out md:hidden
        ${
          isOpen
          ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }
        `}
        >
      {/* Menu lateral */}
      <nav
        className={`
          bg-white w-64 min-h-full absolute right-0 top-0 p-4 shadow-xl
          transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Close button */}
        <div className="flex items-center justify-end">
          <Button variant="close" title="Fechar Modal" onClick={closeModal} />
        </div>

        {/* Nav items */}
        <ul className="flex flex-col text-lg border-y-2 border-gray-300 my-6">
          {navItemHeader.map((nav, index) => (
            <li
              key={index}
              className="my-2 flex items-center gap-2 text-gray-600 rounded-md py-1 px-2 cursor-pointer transition duration-300 hover:bg-green-500 hover:text-white "
            >
              <span>{nav.icon}</span>
              <Link onClick={closeModal} href={nav.href} title={nav.title}>
                {nav.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Button Login - Register */}
        <div className="flex flex-col gap-2">
          <ButtonLink href="/login" title="Fazer login" variant="login" >
            Login
          </ButtonLink>
          <ButtonLink href="/register" title="Registrar uma conta" variant="default" >
            Registrar-se
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
};
