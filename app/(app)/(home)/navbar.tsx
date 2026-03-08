"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";


import { Poppins } from "next/font/google";
import { usePathname } from "next/navigation";
import { NavbarSidebar } from "./navbar-sidebar";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "700",
});
interface NavbarItemProps {
    href: '/';
    children : React.ReactNode;
    isActive?: boolean;
}
const NavbarItem = ({
    href,
    children,
    isActive
}: NavbarItemProps) => {
    return(
        <Button
            variant="outline"
            className={cn(
                "bg-transparent hover:bg-transparent hover:border-primary border-transparent px-3 text-base",
                isActive && "bg-black text-white hover:bg-black hover:text-white"
            )}
        >
            <Link href = {href}>
                {children}
            </Link>
        </Button>
    )
}

const navbarItem = [
    {href: '/' , children: "Home"},
    {href: '/about' , children: "About"},
    {href: '/pricing' , children: "Pricing"},
    {href: '/contact' , children: "Contact"}
]
export const Navbar = () => {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return(
        <nav className="h-15 flex border-b justify-between font-medium">
            <Link href = '/' className="pl-6 flex items-center">
                <span className={cn("text-4xl font-semibold", poppins.className)}>
                    Ganga
                </span>
            </Link>
            <NavbarSidebar 
                open = {isSidebarOpen}
                onOpenChange={setIsSidebarOpen}
                item = {navbarItem}
            />
            <div className="items-center gap-4 hidden lg:flex">
                {navbarItem.map((item) => (
                    <NavbarItem
                        key={item.href}
                        href={item.href}
                        isActive={pathname === item.href}
                    >
                        {item.children}
                    </NavbarItem>
                ))}
            </div>

            <div className="hidden lg:flex items-center">
                <Button
                    
                    variant="secondary"
                    className="border-l border-t-0 border-b-0 border-r-0 px-10 h-10 mr-0.5 hover:bg-pink-400 hover:text-white" 
                >
                    <Link href = '/login'>
                        Login
                    </Link>
                </Button>
                <Button
                    className="border-l border-t-0 border-b-0 border-r-0 px-6 m-1 h-10 ml-0.5 hover:bg-pink-400" 
                >
                    <Link href = 'signup'>
                        Start Selling
                    </Link>
                </Button>
            </div>
            <div className="flex flex-col lg:hidden item-center justify-center ">
                <Button
                    variant="ghost"
                    onClick = {() => setIsSidebarOpen(true)} 
                >
                    <MenuIcon
                        
                    />
                </Button>
            </div>
        </nav>
    )
}