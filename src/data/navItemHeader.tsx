import { Home , Phone , Crown, MessageSquareHeart} from "lucide-react";

type navItemHeaderProps = {
  label: string;
  href: string;
  title: string;
  icon: React.ReactNode;
};

export const navItemHeader:navItemHeaderProps[] = [
  { label: "Home", href: "/", title: "Pagina Home",
    icon: <Home size={18}/>
  },
  {
    label: "Sobre-nos",
    href: "/sobre-nos",
    title: "Navegar para página Sobre-nós",
    icon: <MessageSquareHeart  size={18}/>
  },
  {
    label: "Contatos",
    href: "/contatos",
    title: "Contatos",
    icon: <Phone  size={18}/>
  },
  {
    label: "Planos",
    href: "/planos",
    title: "Conferir Planos",
    icon: <Crown  size={18}/>
  },
];
