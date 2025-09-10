import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">T&T</span>
            </div>
            <span className="text-white font-bold text-xl">
              tour <sub>travel</sub>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="#"
              className="text-white hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="#"
              className="text-white hover:text-primary transition-colors"
            >
              Destinations
            </Link>
            <Link
              href="#"
              className="text-white hover:text-primary transition-colors"
            >
              Tour Listing
            </Link>
            <Link
              href="#"
              className="text-white hover:text-primary transition-colors"
            >
              Pages
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-4 text-white text-sm">
            <span>Save up to $200 when you book by April 30th!</span>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white px-6">
            Book Now
          </Button>
        </div>
      </nav>
    </header>
  );
}
