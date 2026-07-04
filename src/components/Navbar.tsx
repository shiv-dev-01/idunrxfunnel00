import { Button } from "@/components/ui/button";
import vigmd_logo from "@/assets/nextvial_logo.png";
import benalign_logo from "@/assets/benalign_logo.jpeg";
import { useLocation, useNavigate } from "react-router-dom";
import { mergeAffiliateIntoSearch } from "@/lib/affiliateTracking";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const funnelSearch = mergeAffiliateIntoSearch(search);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-gray-200">
      {/* Benalign Branding Banner at Top */}
      {/* <div className="bg-gray-50 border-b border-gray-200 py-1.5 md:py-2">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap flex-row items-center justify-center gap-2 sm:gap-3">
            <span className="text-[10px] sm:text-xs md:text-sm text-gray-700 font-medium text-center">
              Exclusive Program for Benalign Members
            </span>
            <img
              src={benalign_logo}
              alt="Benalign Logo"
              className="h-[20px] sm:h-6 md:h-8 w-auto object-contain"
            />
          </div>
        </div>
      </div> */}
      
      {/* Main Navbar */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left - Logo and Navigation Links */}
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center">
              <img
                src={vigmd_logo}
                alt="Nextvial Logo"
                className="h-6 md:h-5 object-contain"
              />
            </a>
            <div className="hidden md:flex items-center gap-6">
              <a
                href="#how-it-works"
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors"
              >
                How it works
              </a>
              <a
                href="#pricing"
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors"
              >
                Pricing
              </a>
            </div>
          </div>

          {/* Right - Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                window.open("https://member.nextvial.com/", "_blank")
              }
              className="text-xs md:text-sm px-2 md:px-4 text-gray-700 hover:bg-gray-100"
            >
              Sign In
            </Button>
            <Button
              size="sm"
              onClick={() => navigate("/questionnaire" + funnelSearch)}
              className="text-xs md:text-sm px-3 md:px-5 text-white font-semibold border-2 border-[#1a1a1a]
             bg-[#1a1a1a]"
            >
              Get Started
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" color="#fff" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
