import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@base-ui/react";
import Link from "next/link";
import { redirect } from "next/navigation";

interface NavbarItem{
    href: string;
    children: React.ReactNode;
}

interface Props{
    item: NavbarItem[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const NavbarSidebar = ({
    item,
    open,
    onOpenChange,
}: Props) => {
    return(
        <div>
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="left"
                className="p-0 transition-none"
            >
                <SheetHeader className="flex p-4 border-b">
                    <div className="flex items-center">
                        <SheetTitle>
                            Menu
                        </SheetTitle>
                    </div>
                </SheetHeader>
                <ScrollArea className="flex flex-col overflow-y-auto h-full">
                    {item.map((item) => (
                        <Link
                            key={item.href}
                            href = {item.href}
                            className="w-full text-left p-4 flex hover:bg-black hover:text-white items-center text-base font-medium"
                            onClick={()=> open(false)}
                        >
                            {item.children}
                        </Link>
                    ))}
                    <div className="border-t">
                        <Link
                            href = '/signup'
                            className="w-full text-left p-4 flex hover:bg-black hover:text-white items-center text-base font-medium"
                        >
                            Log In
                        </Link>
                        <Link
                            href = '/start-selling'
                            className="w-full text-left p-4 flex hover:bg-black hover:text-white items-center text-base font-medium"
                        >
                            Start Selling
                        </Link>
                    </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>
        </div>
    )
};