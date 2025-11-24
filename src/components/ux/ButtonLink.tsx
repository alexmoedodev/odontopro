//Imports React
import Link from "next/link";
import { AnchorHTMLAttributes } from "react";

//Imports Icons
import { X, LogIn, Menu } from "lucide-react";

type ButtonLinkProps = {
  children?: React.ReactNode; //Optional
  icon?: React.ReactNode; //Optional
  href: string;
  variant: "login" | "default" | "menu" | "close";
  title: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export const ButtonLink = ({
  children,
  icon,
  variant,
  href,
  title,
  className,
  ...props
}: ButtonLinkProps) => {
  const stylesDefault =
    "flex items-center justify-center gap-2 text-sm  rounded-md transition duration-300 cursor-pointer";

  const stylesVariant = {
    login: "px-6 py-2 text-white bg-blue-500 hover:bg-blue-600",
    default:
      "px-6 py-2 text-gray-500 bg-gray-200 hover:bg-gray-300 hover:text-gray-700",
    menu: "p-2 text-gray-500 bg-gray-200 hover:bg-gray-300 hover:text-gray-700",
    close:
      "p-2 text-gray-500 bg-gray-200 hover:bg-gray-300 hover:bg-red-700 hover:text-white",
  };

  const iconDefault = {
    login: <LogIn size={15} />,
    default: null,
    menu: <Menu size={15} />,
    close: <X size={15} />,
  };

  return (
    <Link
      href={href}
      className={`${className} ${stylesDefault} ${stylesVariant[variant]} `}
      title={title}
      {...props}
    >
      {icon ?? iconDefault[variant]} {children}
    </Link>
  );
};
