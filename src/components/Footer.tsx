import vigmd_logo from "@/assets/nextvial_logo.png";
import fmmeds_wordmark from "@/assets/nextvial_logo.png";
import legitScript from "@/assets/icon/legitscript.png";
import visaIcon from "@/assets/icon/visa.png";
import discoverIcon from "@/assets/icon/discover.png";
import masterIcon from "@/assets/icon/master.png";
import amexIcon from "@/assets/icon/americanexpress.png";
import jcbIcon from "@/assets/icon/jcb.png";
import { Building2, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#EBE9E9] text-[#000] py-10 md:py-14">
      <div className="container mx-auto px-4 md:px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left - Brand and contact */}
          <div className="space-y-5 md:space-y-0 md:flex md:items-start md:gap-8">
            <div className="flex flex-col items-center gap-5 text-center md:gap-3">
              <a
                href="https://www.legitscript.com/websites/?checker_keywords=nextvial.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0"
              >
                <img src={legitScript} alt="LegitScript Certified" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
              </a>
              <div className="flex flex-col items-center gap-2">
                <img src={vigmd_logo} alt="Nextvial" className="h-6 md:h-6 object-contain" />
                <span className="inline-block text-xs md:text-sm px-3 py-1 rounded">
                  ©2026
                </span>
              </div>
            </div>
            <div className="space-y-3 text-sm md:text-base md:min-w-[320px]">
              <div className="flex items-center gap-3">
                {/* <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Building2 className="h-5 w-5 text- [#1e3a8a]" />
                </span>
                <span className="opacity-90">Med excellence united LLC</span> */}
              </div>
              {/* <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-[#1e3a8a]" />
                </span>
                <span className="opacity-90">301 E. Ocean Avenue, Suite #3, Lantana, FL 33462
                </span>
                 <span className="opacity-90">2005 Evergreen Street, Suite 1200</span> 
              </div> */}
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Phone className="h-5 w-5 text-[#1e3a8a]" />
                </span>
                <a href="tel:833 475 0421" className="opacity-90 underline underline-offset-2 hover:text-[#2B3168]">tel: 833 475 0421 </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Mail className="h-5 w-5 text-[#1e3a8a]" />
                </span>
                <a href="mailto:support@nextvial.com" className="opacity-90 underline underline-offset-2 hover:text-[#2B3168]">email: support@nextvial.com</a>
              </div>
            </div>
          </div>

          {/* Right - Legal first, payment icons at bottom */}
          <div className="flex flex-col justify-between md:justify-end text-left md:text-right items-start md:items-end">
            <div style={{ paddingRight: '5rem' }}>
              <h4 className="text-[#2B3168] font-bold mb-2 text-left md:text-left">Legal</h4>
              <div className="h-[2px] w-24 bg-white/20 mb-4"></div>
              <ul className="space-y-3 text-sm md:text-base text-left md:text-left">
                <li>
                  <Link to={"/returnsandrefund"} className="hover:underline">Returns & Refund</Link>
                </li>
                <li>
                  <Link to={"/termsofservice"} className="hover:underline">Terms Of Service</Link>
                </li>
                <li>
                  <Link to={"/privacypolicy"} className="hover:underline">Privacy Policy</Link>

                </li>
                <li>
                  <Link to={"/ccpa"} className="hover:underline">CCPA Opt-Out</Link>
                  {/* <a href="https://www.nextvial.com/ccpa/" target="_blank" className="hover:underline">CCPA Opt-Out</a> */}
                </li>
                {/* <li>
                  <Link to={"/telehealthconsent"} className="hover:underline">Telehealth Consent</Link>
                </li> */}
              </ul>
            </div>
            <div className="mt-8 flex items-center gap-3 self-start md:self-end">
              <img src={visaIcon} alt="Visa" className="h-8 w-12 object-contain" />
              <img src={masterIcon} alt="Mastercard" className="h-8 w-12 object-contain" />
              <img src={discoverIcon} alt="Discover" className="h-8 w-12 object-contain" />
              <img src={amexIcon} alt="American Express" className="h-8 w-12 object-contain" />
              <img src={jcbIcon} alt="JCB" className="h-8 w-12 object-contain" />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 text-xs md:text-sm opacity-80">
          <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-3">
            <p className="text-center md:text-left">© 2026 Nextvial. All rights reserved.</p>
            <div className="flex items-center gap-6 text-white">
              <a href="https://www.nextvial.com/faq/" target="_blank" className="hover:underline">FAQ</a>
              <a href="https://www.nextvial.com/contact-us/" target="_blank" className="hover:underline">Contact us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
