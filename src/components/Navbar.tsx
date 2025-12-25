import React from "react";
import Link from "next/link";
import { Moon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
export default function Navbar() {
  return (
    <nav className="p-4 flex items-center justify-between">
      {/* {left} */}
      collapseAbleButton
      {/* {right} */}
      <div className="flex items-center gap-4">
        <Link href={"#"}>Dashboard</Link>
        <Moon />
        <Avatar className="rounded-lg">
          <AvatarImage
            src="https://github.com/evilrabbit.png"
            alt="@evilrabbit"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
}
