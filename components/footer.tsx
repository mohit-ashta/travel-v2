import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <>
      <div className="relative h-32 overflow-hidden">
        <svg
          viewBox="0 0 1200 200"
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,200 L0,100 L100,80 L200,120 L300,60 L400,100 L500,40 L600,80 L700,20 L800,60 L900,100 L1000,40 L1100,80 L1200,60 L1200,200 Z"
            fill="#1f2937"
          />
        </svg>
      </div>

      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary rounded mr-2 flex items-center justify-center">
                  T&T
                </div>
                <span className="text-xl font-bold">Tour and Travel</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner for unforgettable travel experiences around
                the world.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>123 Travel Street, Adventure City</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@tour&travel.com</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Tour Packages
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Custom Tours
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Group Travel
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Corporate Travel
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Travel Insurance
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Tour and Travel Travel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
