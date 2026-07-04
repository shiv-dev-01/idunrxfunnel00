import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { mergeAffiliateIntoSearch } from "@/lib/affiliateTracking";
import heroCoverImage from "@/assets/hero_cover_image.png";
import productCard from "@/assets/products.png";
import heroCoverMobile from "@/assets/hero_cover_image_mobile.png";
import productCardMobile from "@/assets/products_mobile.png";
import fmmedsHeroBackground from "@/assets/fmmeds_hero_background.png";
import semiBgImage from "@/assets/semaglutide-fmmeds-bottle-withShadow.png";
import tirzepatideBgImage from "@/assets/trizepatide-fmmeds-bottle-withShadow.png";
import vigmd_logo from "@/assets/nextvial_logo.png";
import benalign_logo from "@/assets/benalign_logo.jpeg";


const Hero = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const funnelSearch = mergeAffiliateIntoSearch(search);

  const prodCards = <div className="flex flex-col gap-4 mt-4 max-w-2xl">
    <div className="flex flex-col md:flex-row gap-3 md:gap-10 justify-start" onClick={() => navigate("/questionnaire" + funnelSearch)} >
      <div className="flex flex-col w-full md:grow md:max-w-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl pt-4 px-3 md:px-4 pb-4 md:pb-6 card-bg semaglutide hero-semaglutide" >
        <h2 className="text-lg md:text-xl font-bold text-[#000]">Semaglutide</h2>
        <hr className="my-2" />

          <div className="my-3 md:my-12">
          <p className="text-xs md:text-sm text-[#000] mb-1">Starting at</p>
          <h2 className="text-2xl md:text-3xl font-black text-[#000]">$89.5 <span className="text-sm md:text-base">/month</span></h2>
        </div>

        <span className="text-start w-2/3  md:text-start space-y-1" >
          {/* <p className="text-green-500 font-extrabold text-xs">✔ Most Prescribed</p> */}
          {/* <p className="text-black font-extrabold text-xs" >✔ 15-20% Weight Loss*</p> */}
          <p className="text-black font-extrabold text-xs" >✔ Works on 1 GLP Receptor</p>
          <p className="text-black font-extrabold text-xs" >✔ No Membership Fees</p>
          <p className="text-black  text-xs" >✔ No Hidden Fees</p>
          <p className="text-black  text-xs">✔ Everything Included</p>
        </span>
      </div>


      <div className="flex flex-col w-full md:grow md:max-w-sm rounded-xl overflow-hidden shadow-lg  hover:shadow-xl pt-4 px-3 md:px-4 pb-4 md:pb-6 card-bg tirzepatide hero-tirzepatide" >
        <h2 className="text-lg md:text-xl font-bold text-[#000]">Tirzepatide</h2>
        <hr className="my-2" />

          <div className="my-3 md:my-12">
          <p className="text-xs md:text-sm text-[#000] mb-1">Starting at</p>
          <h2 className="text-2xl md:text-3xl font-black text-[#000]">$149 <span className="text-sm md:text-base">/month</span></h2>
        </div>

        <span className="text-start md:text-start w-2/3 space-y-1" >
          {/* <p className="text-green-500 font-extrabold text-xs">✔ Most Effective</p> */}
          {/* <p className="text-black font-extrabold text-xs" >✔ 20%-25% Weight Loss*</p> */}
          <p className="text-black font-extrabold text-xs" >✔ Works on 2 GLP Receptors</p>
          <p className="text-black font-extrabold text-xs" >✔ No Membership Fees</p>
          <p className="text-black  text-xs" >✔ No Hidden Fees</p>
          <p className="text-black  text-xs">✔ Everything Included</p>
        </span>
      </div>
    </div>
  </div>;

  return (
    <section className="pt-20 pb-8 md:pt-28 md:pb-12 lg:pt-18 lg:pb-10 overflow-hidden relative" style={{
      backgroundImage: `url(${fmmedsHeroBackground})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      <div className="container mx-auto px-0 md:px-4 lg:px-8">
        {/* Mobile layout */}
        <div className="grid md:hidden gap-6 items-start px-4">
          <div className="space-y-3 pt-6">
            {/* Logos - Mobile View */}
            {/* <div className="flex items-center justify-center gap-4 mb-4"> */}
            {/* <div className="flex items-center justify-center gap-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
                <img
                  src={vigmd_logo}
                  alt="TrulyRX"
                  className="h-6 w-auto object-contain opacity-100"
                />
                <span className="text-gray-400">•</span>
                <img
                  src={benalign_logo}
                  alt="BenAlign"
                  className="h-6 w-auto object-contain opacity-100"
                />
              </div> */}
            {/* </div> */}
            {/* Badge */}
            {/* <div className="flex justify-center mb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#CCF5E7] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#2f8185]"></span>
                <span className="text-[#2f8185] font-bold">
                  EXCLUSIVE PROGRAM FOR BENALIGN MEMBERS
                </span>
              </div>
            </div> */}
            <h1 className="text-[23px] font-bolder leading-tight text-center text-[#000]">
              TRANSFORM YOUR <span className="text-[#1a1a1a]">WEIGHT-LOSS</span> JOURNEY WITH GLP-1 THERAPY
            </h1>
            <p className="text-sm text-[#000] text-center">
              Clinically guided, compounded GLP-1 treatments designed for real, sustainable results.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex justify-center">
                <Button
                  size="lg"
                  className="text-sm text-white font-semibold h-11 px-5 w-auto border-2 border-[#ffffff] bg-[#1a1a1a] hover:bg-[#1a1a1a]/90 get-started-btn"
                  onClick={() => navigate("/questionnaire" + funnelSearch)}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              {/* <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors italic">Important Safety Information</a> */}
            </div>
            {prodCards}
          </div>
        </div>

        {/* Desktop/tablet layout */}
        <div className="hidden md:grid lg:grid-cols-2 mb-12 gap-8 md:gap-12 lg:gap-16 items-center px-4 md:px-0">
          {/* Left Content */}
          <div className="space-y-3 md:space-y-4 pt-4 md:pt-6 lg:pt-8">
            {/* Badge */}
            {/* <div className="flex justify-start mb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#CCF5E7] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#2f8185]"></span>
                <span className="text-[#2f8185] font-bold">
                  EXCLUSIVE PROGRAM FOR BENALIGN MEMBERS
                </span>
              </div>
            </div> */}

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-[#000]">
              <span className="text-[#000]">TRANSFORM YOUR <span className="text-[#1a1a1a]">WEIGHT-LOSS</span>  JOURNEY WITH <span className="text-[#1a1a1a]">GLP-1</span> THERAPY</span>
            </h1>

            <p className="text-sm md:text-base lg:text-lg text-[#000] max-w-2xl">
              Clinically guided, compounded GLP-1 treatments designed for real, sustainable results.
            </p>

            <div className="flex flex-col gap-2 md:gap-3 pt-1 md:pt-2">
              <div className="flex justify-start">
                <Button
                  size="lg"
                  className=" bg-[#1a1a1a] text-sm md:text-base text-white font-semibold h-12 md:h-14 px-6 md:px-8 w-auto border-2 border-[#ffffff] rounded-xl  hover:bg-[#1a1a1a]/90 hero get-started-btn"
                  onClick={() => navigate("/questionnaire" + funnelSearch)}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </Button>
              </div>
              {/* <a 
                href="#" 
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors italic"
              >
                Important Safety Information
              </a> */}

            </div>

            {/* Product Card Image */}
            {prodCards}


          </div>

          {/* Right Content - Composite Hero Image */}
          <div className="flex flex-col items-end justify-center relative min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
            <div className="relative w-full max-w-3xl flex items-center justify-end">
              <img
                src={heroCoverImage}
                alt="Hero Cover"
                className="w-[500px] h-180px object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
