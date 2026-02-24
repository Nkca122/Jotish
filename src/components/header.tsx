import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Home, User } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  return (
    <>
      <header className="absolute z-20 w-full top-4 px-8 lg:px-32 h-16">
        <div className="flex justify-between items-center h-full">
          <div className="flex justify-center items-center gap-2 h-full">
            <img src="design6.png" className="h-full" />
            <div className="px-2 flex flex-col justify-center items-start border-l">
              <h6>JOTISH</h6>
              <p className="text-xs">Online Astrology</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-none">
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-none">
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Link
                    to={"/dashboard"}
                    className="inline-flex gap-2 justify-center items-center w-full"
                  >
                    Dashboard <Home />
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Link
                    to={"/"}
                    className="inline-flex gap-2 justify-center items-center w-full"
                  >
                    Login <User />
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </>
  );
}
