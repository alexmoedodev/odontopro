"use client";
//React
import Link from "next/link";
import { useState } from "react";

// Imports Components
import NavHeaderDesktop from "./NavHeaderDesktop";
import { NavHeaderMoblie } from "./NavHeaderMoblie";

//Import Compontents UX
import { ButtonLink } from "@/src/components/ux/ButtonLink";
import { Button } from "@/src/components/ux/Button";

export const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  return (
    <header className="bg-white w-full h-20 md:h-24 px-4 shadow-md flex items-center transition-all duration-300 fixed z-10">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Logo */}
        <div>
          <Link
            href="/"
            className="text-2xl md:text-4xl text-gray-800 font-bold"
          >
            Odonto<span className="text-emerald-700">Pro</span>
          </Link>
        </div>

        {/* Nav Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <NavHeaderDesktop />
        </div>

        {/* Buttons Login - Register  Desktop */}
        <div className="hidden md:flex items-center gap-1">
          <ButtonLink href="/login" title="Fazer login" variant="login">
            Login
          </ButtonLink>
          <ButtonLink
            href="/register"
            title="Registrar uma conta"
            variant="default"
          >
            Registrar-se
          </ButtonLink>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="menu"
            title="Abrir Menu"
            aria-label="Abrir Menu de Navegação"
            onClick={() => setIsOpenMenu(true)}
          />
        </div>
      </div>

      {/* Mobile Menu  */}
      <NavHeaderMoblie
        isOpen={isOpenMenu}
        closeModal={() => setIsOpenMenu(!isOpenMenu)}
      />
    </header>
  );
};
