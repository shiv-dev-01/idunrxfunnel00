import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { mergeAffiliateIntoSearch } from "@/lib/affiliateTracking";
import {
  formatPriceValue,
  getMonthlyStartingPriceFromProducts,
} from "@/lib/checkoutHelpers";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ClipboardList,
  Stethoscope,
  Truck,
  Lock,
  Info,
  InfoIcon,
  Dot,
  Check,
} from "lucide-react";
import vigmdLogo from "@/assets/nextvial_logo.png";
import productImage from "@/assets/product_image.png";
import forbes from "@/assets/forbes-laurel.png";
import doctorImage from "@/assets/doc.png";

import doctorcollage from "@/assets/remedy-collage.png";
import glpsyringe from "@/assets/glp1-syringe.png";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado",
  "Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho",
  "Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana",
  "Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi",
  "Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey",
  "New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma",
  "Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington",
  "West Virginia","Wisconsin","Wyoming",
];

const TOTAL_STEPS = 10;

// --- Shared progress header ------------------------------------------------
interface QuizHeaderProps {
  step: number;
  onBack?: () => void;
}
const QuizHeader = ({ step, onBack }: QuizHeaderProps) => (
  <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm ">
    <div className="max-w-xl mx-auto px-4 pt-5 md:pt-12 pb-2.5">
      <div className="flex items-center justify-between mb-2.5 md:mb-12">
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-black hover:text-gray-700 transition-colors font-medium"
          >
            <ArrowLeft size={24} />
            
          </button>
        ) : (
          <div className="w-16" />
        )}
        <img src={vigmdLogo} alt="Nextvial" className="h-7" />
        <span className="w-16 text-right text-xs text-gray-400 font-medium">
          {/* {step} / {TOTAL_STEPS} */}
          <div className="flex items-center gap-2 flex-col-reverse justify-end text-right text-[10px] text-gray-600 quiz-blue:text-gray-200">
            <div className="flex items-center gap-0.5" aria-label="TrustPilot rating">
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="pf0" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="100%" stop-color="#00B67A"></stop>
                    <stop offset="100%" stop-color="#DDDDE7"></stop>
                  </linearGradient>
                </defs>
                <path d="M19.9893 0H0V19.9893H19.9893V0Z" fill="#00B67A"></path>
                <path d="M13.0364 12.3281L9.99634 13.0985L14.3066 16.2426L13.0364 12.3281Z" fill="white"></path>
                <path d="M11.6412 8.03898H16.9925L12.6823 11.1623L10.0171 13.078L5.68607 16.2013L7.33102 11.1623L3 8.03898H8.35131L9.99627 3L11.6412 8.03898Z" fill="white"></path>
              </svg>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="pf0" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="100%" stop-color="#00B67A"></stop>
                    <stop offset="100%" stop-color="#DDDDE7"></stop>
                  </linearGradient>
                </defs>
                <path d="M19.9893 0H0V19.9893H19.9893V0Z" fill="#00B67A"></path>
                <path d="M13.0364 12.3281L9.99634 13.0985L14.3066 16.2426L13.0364 12.3281Z" fill="white"></path>
                <path d="M11.6412 8.03898H16.9925L12.6823 11.1623L10.0171 13.078L5.68607 16.2013L7.33102 11.1623L3 8.03898H8.35131L9.99627 3L11.6412 8.03898Z" fill="white"></path>
              </svg>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="pf0" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="100%" stop-color="#00B67A"></stop>
                    <stop offset="100%" stop-color="#DDDDE7"></stop>
                  </linearGradient>
                </defs>
                <path d="M19.9893 0H0V19.9893H19.9893V0Z" fill="#00B67A"></path>
                <path d="M13.0364 12.3281L9.99634 13.0985L14.3066 16.2426L13.0364 12.3281Z" fill="white"></path>
                <path d="M11.6412 8.03898H16.9925L12.6823 11.1623L10.0171 13.078L5.68607 16.2013L7.33102 11.1623L3 8.03898H8.35131L9.99627 3L11.6412 8.03898Z" fill="white"></path>
              </svg>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="pf4" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="70.00000000000001%" stop-color="#00B67A"></stop>
                    <stop offset="70.00000000000001%" stop-color="#DDDDE7"></stop>
                  </linearGradient>
                </defs>
                <path d="M19.9893 0H0V19.9893H19.9893V0Z" fill="url(#pf4)"></path>
                <path d="M13.0364 12.3281L9.99634 13.0985L14.3066 16.2426L13.0364 12.3281Z" fill="white"></path>
                <path d="M11.6412 8.03898H16.9925L12.6823 11.1623L10.0171 13.078L5.68607 16.2013L7.33102 11.1623L3 8.03898H8.35131L9.99627 3L11.6412 8.03898Z" fill="white"></path>
              </svg>
            </div>
            <div className="flex items-center gap-1 font-medium">
                <span className="font-light">Excellent</span>
                <span className="font-bold">4.7</span>
            </div>
          </div>
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.round((step / TOTAL_STEPS) * 100)}%` }}
        />
      </div>
    </div>
  </div>
);

// --- Reusable large option card --------------------------------------------
interface OptionCardProps {
  label: string;
  sublabel?: string;
  emoji?: string;
  selected: boolean;
  onClick: () => void;
}
const OptionCard = ({ label, sublabel, emoji, selected, onClick }: OptionCardProps) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-5 text-left rounded-2xl border-2 transition-all duration-200 active:scale-[0.98] ${
      selected
        ? "border-primary bg-primary/8 shadow-md"
        : "border-gray-200 hover:border-primary/50 hover:bg-primary/5"
    }`}
  >
    {emoji && <span className="text-2xl flex-shrink-0">{emoji}</span>}
    <div className="flex-1 min-w-0">
      <p className={`font-semibold text-base md:text-lg ${selected ? "text-gray-900" : "text-gray-700"}`}>
        {label}
      </p>
      {sublabel && <p className="text-sm text-gray-500 mt-0.5">{sublabel}</p>}
    </div>
    <div
      className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
        selected ? "border-primary bg-primary" : "border-gray-300"
      }`}
    >
      {selected && <div className="w-2 h-2 rounded-full bg-white" />}
    </div>
  </button>
);

const QUIZ_SELECT_TRIGGER =
  "h-14 rounded-xl border-2 !border-gray-200 bg-white text-base text-gray-900 shadow-none focus:!border-primary focus:ring-2 focus:ring-primary/20 data-[state=open]:!border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20 [&_svg]:text-primary/70";
const QUIZ_SELECT_CONTENT = "rounded-xl border-gray-200 bg-white shadow-lg";
const QUIZ_SELECT_ITEM =
  "cursor-pointer rounded-lg py-2.5 text-base focus:!bg-primary/10 focus:!text-gray-900 data-[highlighted]:!bg-primary/10 data-[highlighted]:!text-gray-900 data-[state=checked]:font-semibold data-[state=checked]:text-gray-900 [&_svg]:!text-primary";

const Questionnaire = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  const [step, setStep] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [step]);

  useEffect(() => {
    document.body.classList.add("questionnaire-page");
    return () => document.body.classList.remove("questionnaire-page");
  }, []);

  // -- State ------------------------------------------------------------------
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [state, setState] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [dobMonth, setDobMonth] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [email, setEmail] = useState("");
  const [emailConsent, setEmailConsent] = useState(true);
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState("");
  const [smsTermsConsent, setSmsTermsConsent] = useState(true);
  const [smsTransactional, setSmsTransactional] = useState(false);
  const [smsMarketing, setSmsMarketing] = useState(false);
  const [heightFeet, setHeightFeet] = useState("");
  const [heightInches, setHeightInches] = useState("");
  const [weight, setWeight] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [goalWeightError, setGoalWeightError] = useState("");
  const [currentlyTakesMedication, setCurrentlyTakesMedication] = useState("");
  const [selectedMedicationType, setSelectedMedicationType] = useState("");
  const [selectedDosage, setSelectedDosage] = useState("");
  const [selectedFinalMedication, setSelectedFinalMedication] = useState("");
  const [semaglutideProducts, setSemaglutideProducts] = useState<any[]>([]);
  const [tirzepatideProducts, setTirzepatideProducts] = useState<any[]>([]);
  const [loadingSema, setLoadingSema] = useState(false);
  const [loadingTirz, setLoadingTirz] = useState(false);
  const [semaFetchFailed, setSemaFetchFailed] = useState(false);
  const [tirzFetchFailed, setTirzFetchFailed] = useState(false);
  const [selectedPlan1, setSelectedPlan1] = useState('12-months');

  const startWeightNum = parseFloat(weight) || 0;
  const goalWeightNum = parseFloat(goalWeight) || 0;
  const computedLoseLbs = Math.max(0, startWeightNum - goalWeightNum);

  // Track selected button option: 'none' | 'glp1' | 'other'
  const [medicationStatus, setMedicationStatus] = useState<string>('');
  // Track optional text detail context for previous history
  const [medicationDetails, setMedicationDetails] = useState<string>('');

  // DOB
  const [displayValue, setDisplayValue] = useState<string>(() => {
    if (!dobMonth) return '';
    if (!dobDay) return dobMonth;
    return `${dobMonth}/${dobDay}/${dobYear}`;
  });

  // Sync internal layout if parent components reset or change the state from outside
  useEffect(() => {
    if (!dobMonth && !dobDay && !dobYear) {
      setDisplayValue('');
    }
  }, [dobMonth, dobDay, dobYear]);

  // Handle backspace gracefully when trailing character is a slash
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      const target = e.currentTarget;
      const value = target.value;
      
      // If the character right before the cursor is a slash, drop it along with the previous digit
      if (value.endsWith('/') && target.selectionStart === value.length) {
        e.preventDefault();
        const updatedValue = value.slice(0, -2);
        setDisplayValue(updatedValue);
        updateParentStates(updatedValue);
      }
    }
  };

  const updateParentStates = (formattedString: string) => {
    const segments = formattedString.split('/');
    setDobMonth(segments[0] || '');
    setDobDay(segments[1] || '');
    setDobYear(segments[2] || '');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const cleanInput = input.replace(/\D/g, ''); // Extract only raw numeric values
    
    let formatted = '';
    if (cleanInput.length > 0) {
      formatted += cleanInput.substring(0, 2); // Month
    }
    if (cleanInput.length > 2) {
      formatted += '/' + cleanInput.substring(2, 4); // Day
    }
    if (cleanInput.length > 4) {
      formatted += '/' + cleanInput.substring(4, 8); // Year
    }

    setDisplayValue(formatted);
    updateParentStates(formatted);
  };

  const getFutureDate = (monthsToAdd: number) => {
  const date = new Date();

  date.setMonth(date.getMonth() + monthsToAdd);

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

  const plansData: Record<
  string,
  {
    months: number;
    targetDate: string;
    midpointLabel: string;
  }
> = {
  '3-months': {
    months: 3,
    targetDate: getFutureDate(3),
    midpointLabel: '1.5 mo',
  },

  '6-months': {
    months: 6,
    targetDate: getFutureDate(6),
    midpointLabel: '3 mo',
  },

  '12-months': {
    months: 12,
    targetDate: getFutureDate(12),
    midpointLabel: '6 mo',
  },
};

const commonGraph = {
  remedyPath:
    "M -10,105 C 40,105 90,120 140,165 C 185,205 240,245 360,255",

  glp1Path:
    "M -10,105 C 40,105 90,120 140,165 C 190,185 260,205 360,195",

  glp1DotY: 195,
};

useEffect(() => {
  if (step === 1) {
    const timer = setTimeout(() => {
      setStep(2); // move to next step
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [step]);

const activeData = {
  ...(plansData[selectedPlan1] || plansData['12-months']),
  ...commonGraph,
};
  const [showGraphContent, setShowGraphContent] = useState(false);
useEffect(() => {
  if (step === 12) {
    setShowGraphContent(false);

    const timer = setTimeout(() => {
      setShowGraphContent(true);
    }, 100);

    return () => clearTimeout(timer);
  }
}, [step, selectedPlan1]);

useEffect(() => {
  setShowGraphContent(false);

  const timer = setTimeout(() => {
    setShowGraphContent(true);
  }, 2000);

  return () => clearTimeout(timer);
}, [selectedPlan1]);

  useEffect(() => {
    if (selectedMedicationType === "semaglutide" && semaglutideProducts.length === 0) {
      fetchSemaglutideProducts();
    } else if (selectedMedicationType === "tirzepatide" && tirzepatideProducts.length === 0) {
      fetchTirzepatideProducts();
    }
  }, [selectedMedicationType]);

  useEffect(() => {
    if (step === 10) {
      if (semaglutideProducts.length === 0) fetchSemaglutideProducts();
      if (tirzepatideProducts.length === 0) fetchTirzepatideProducts();
    }
  }, [step]);

  // Some whitelabel endpoints may return mixed product rows.
  // Filter them so the Plans page can reliably map monthly/3/6/12-month SKUs.
  const isSemaglutideProduct = (p: any) => {
    const sku = String(p?.sku || "").toLowerCase();
    const name = String(p?.product_name || "").toLowerCase();
    return (
      sku.includes("semaginj") ||
      name.includes("semaglutide") ||
      (name.includes("glp-1") && !name.includes("gip"))
    );
  };

  const isTirzepatideProduct = (p: any) => {
    const sku = String(p?.sku || "").toLowerCase();
    const name = String(p?.product_name || "").toLowerCase();
    return (
      sku.includes("tirz") ||
      name.includes("tirzepatide") ||
      (name.includes("glp-1") && name.includes("gip")) ||
      name.includes("+ gip")
    );
  };

  const fetchSemaglutideProducts = async () => {
    setLoadingSema(true);
    setSemaFetchFailed(false);
    try {
      const response = await axios.get(
        "https://panel.whitelabelmd.com/nextvial/api/get_all_sema"
      );
      if (response.data.status === 1) {
        const list = Array.isArray(response.data.data) ? response.data.data : [];
        const filtered = list.filter(isSemaglutideProduct);
        setSemaglutideProducts(filtered);
        if (!getMonthlyStartingPriceFromProducts(filtered)) {
          setSemaFetchFailed(true);
        }
      } else {
        setSemaFetchFailed(true);
      }
    } catch (error) {
      console.error("Error fetching semaglutide products:", error);
      setSemaFetchFailed(true);
    } finally {
      setLoadingSema(false);
    }
  };

  const fetchTirzepatideProducts = async () => {
    setLoadingTirz(true);
    setTirzFetchFailed(false);
    try {
      const response = await axios.get(
        "https://panel.whitelabelmd.com/nextvial/api/get_all_tirz"
      );
      if (response.data.status === 1) {
        const list = Array.isArray(response.data.data) ? response.data.data : [];
        const filtered = list.filter(isTirzepatideProduct);
        setTirzepatideProducts(filtered);
        if (!getMonthlyStartingPriceFromProducts(filtered)) {
          setTirzFetchFailed(true);
        }
      } else {
        setTirzFetchFailed(true);
      }
    } catch (error) {
      console.error("Error fetching tirzepatide products:", error);
      setTirzFetchFailed(true);
    } finally {
      setLoadingTirz(false);
    }
  };

  const renderMedicationStartingPrice = (
    loading: boolean,
    fetchFailed: boolean,
    products: any[],
  ) => {
    if (loading) {
      return (
        <span className="text-sm text-gray-400 animate-pulse">
          Loading pricing...
        </span>
      );
    }
    const monthly = getMonthlyStartingPriceFromProducts(products);
    if (monthly != null && !fetchFailed) {
      return (
        <>
          <span className="text-xs text-gray-400">Starting at </span>
          <span className="text-xl font-extrabold text-primary">
            ${formatPriceValue(monthly)}
          </span>
          <span className="text-sm text-gray-400">/mo</span>
        </>
      );
    }
    return (
      <span className="text-sm text-gray-500">
        Pricing temporarily unavailable
      </span>
    );
  };

  // -- Handlers ---------------------------------------------------------------
  const handleStep1Continue = () => {
    if (!agreedToTerms) return;
    setStep(2);
  };

  const handleStep2Continue = () => {
    if (!state || !gender || !dobMonth || !dobDay || !dobYear) return;
    setStep(10);
  };

  const handleStep3Continue = () => {
    if (!dobMonth || !dobDay || !dobYear) return;
    setStep(4);
  };

  const handleStep4Continue = () => {
    if (!heightFeet || !heightInches || !weight) return;
    setStep(3);
  };

  const handleStep5Continue = () => {
    if (!goalWeight) { setGoalWeightError("Please enter your goal weight"); return; }
    const curr = parseFloat(weight);
    const goal = parseFloat(goalWeight);
    if (goal >= curr) {
      setGoalWeightError(`Goal must be less than current weight (${curr} lbs)`);
      return;
    }
    setGoalWeightError("");
    setStep(4);
  };

  const handleStep11Continue = () => {
    if (!selectedPlan1) return;
    setStep(5);
  };
   const handleStep12Continue = () => {

    setStep(6);
  };
     const handleStep13Continue = () => {

    setStep(7);
  };

      const handleStep14Continue = () => {

    setStep(8);
  };

  const handlePlanSelect = (plan: string) => {
  if (plan === 'help-me-choose') {
    setSelectedPlan1('12-months');
  } else {
    setSelectedPlan1(plan);
  }

  setStep(5);
};

  const handleStep6Continue = () => setStep(7);

  const handleMedQuestionSelect = (value: string) => {
    setCurrentlyTakesMedication(value);
    setTimeout(() => {
      if (value === "yes") setStep(8);
      else setStep(10);
    }, 300);
  };

  const handleStep8Selection = (medicationType: string) => {
    setSelectedMedicationType(medicationType);
    setTimeout(() => setStep(9), 300);
  };

  const handleStep9Continue = () => {
    if (!selectedDosage) return;
    setStep(10);
  };

  const handleStep10Selection = (medicationType: string) => {
    setSelectedFinalMedication(medicationType);
    setTimeout(() => {
      navigate("/plans" + mergeAffiliateIntoSearch(search), {
        state: {
          medicationType,
          selectedDosage,
          semaglutideProducts,
          tirzepatideProducts,
          firstName,
          lastName,
          phone,
          email,
          state,
        },
      });
    }, 300);
  };

  const calculateWeightLoss = () => {
    const curr = parseFloat(weight);
    const goal = parseFloat(goalWeight);
    return curr > goal ? curr - goal : 0;
  };

  const formatPhoneNumber = (value: string) => {
    const n = value.replace(/\D/g, "");
    if (n.length <= 3) return n;
    if (n.length <= 6) return `(${n.slice(0, 3)}) ${n.slice(3)}`;
    return `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhoneNumber(e.target.value));
  };


  
  // --- STEP 1: Welcome / Intro -----------------------------------------------
  if (step === 1 || !step) {
    return (
      <div className="w-full bg-[#f3e7c5]/60 pt-10 min-h-[100vh]">
        <div className=" w-full  ">
          <div className="max-w-lg mx-auto px-5 flex flex-col  items-baseline">
              <img src={vigmdLogo} alt="Nextvial" className="h-5 " />
            <div className=" bg-slate-50 p-6 flex items-center justify-center font-sans absolute bottom-0 rounded-tr-[20px] rounded-tl-[20px]">
              {/* Main Card Container */}
              <div className="  p-2 max-w-lg w-full  relative overflow-hidden">
                
                {/* --- Top Section --- */}
                <div className="flex items-start justify-between mb-10">
                  
                  {/* Left: Doctor Avatar Badge */}
                  <div className="relative">
                    <img 
                      src={doctorImage} 
                      alt="Clinician Avatar"
                      className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div className="absolute inset-0 rounded-full border border-slate-200" />
                  </div>

                  {/* --- Right: Animated Loading Spinner --- */}
                  {/* Uses Tailwind's built-in animate-spin utility */}
                  <div className="absolute top-8 right-8 text-slate-300">
                    <svg className="animate-spin h-10 w-10" viewBox="0 0 24 24">
                      <circle 
                        className="opacity-25" 
                        cx="12" cy="12" r="10" 
                        stroke="currentColor" strokeWidth="2.5" fill="none"
                      />
                      <path 
                        className="opacity-90" 
                        fill="none" stroke="currentColor" strokeWidth="2.5" 
                        strokeLinecap="round"
                        d="M12 2a10 10 0 0 1 10 10"
                      />
                    </svg>
                  </div>
                </div>

                {/* --- Header Section --- */}
                <div className="mb-10 pr-16">
                  <h1 className="text-lg md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
                    Your Personalized Plan — in 2 minutes.
                  </h1>
                </div>

                {/* --- Timeline Section --- */}
                <div className="space-y-6 relative pl-10">
                  
                  {/* Vertical Connecting Line (Mapped Math) */}
                  <div className="absolute left-[20px] top-2.5 bottom-2.5 w-[1.5px] bg-slate-200" />

                  {/* Node 1: Completed State */}
                  <div className="flex items-center gap-4 relative pl-[14px]">
                    {/* Checked Node Icon */}
                    <div className="absolute left-[-31px] top-1 w-6 h-6 flex items-center justify-center rounded-full bg-slate-100 border border-slate-200 z-10">
                      <Check className="w-4 h-4 text-slate-400 stroke-[2.5]" />
                    </div>
                    <p className="text-base font-normal text-slate-500 flex items-center gap-2">
                      
                      Primary Goal: Lose weight and keep it off
                    </p>
                  </div>

                  {/* Node 2: CURRENT Highlighted State */}
                  <div className="flex items-center gap-4 relative z-10 pl-[14px]">
                    {/* Current Green Dot Node */}
                    <div className="absolute left-[-31px] top-1 w-6 h-6 flex items-center justify-center rounded-full bg-white z-10">
                      <Dot className="w-7 h-7 text-primary stroke-[3]" />
                    </div>
                    
                    {/* --- Highlighted Focus Box --- */}
                    <div className="flex-1 bg-white p-5 rounded-xl border border-slate-100 shadow-xl border shadow-slate-100/80 flex items-center justify-between">
                      <div>
                        <p className="text-base font-medium text-slate-800">Quick health profile</p>
                        <p className="text-sm text-slate-500 mt-0.5">Target weight, body & lifestyle</p>
                      </div>
                      {/* Timing Badge */}
                      <div className="text-xs font-medium text-primary px-3 py-1.5 rounded-full bg-primary/10">
                        60s
                      </div>
                    </div>
                  </div>

                  {/* Node 3: Pending Gray State */}
                  <div className="flex items-center gap-4 relative pl-3.5">
                    {/* Gray Circular Node */}
                    <div className="absolute left-[-31px] top-1 w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200 z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    </div>
                    <p className="text-base font-medium text-slate-500 flex items-center gap-10 flex-1">
                      <span>We match your plan</span>
                      <span className="text-xs font-medium text-slate-400 px-3 py-1.5 rounded-full bg-slate-100 ml-auto mr-[20px]">
                        30s
                      </span>
                    </p>
                  </div>

                  {/* Node 4: Final Clinician Step */}
                  <div className="flex items-center gap-4 relative pl-3.5">
                    {/* Gray Circular Node */}
                    <div className="absolute left-[-31px] top-1 w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200 z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    </div>
                    <p className="text-base font-medium text-slate-500">
                      Clinician reviews & prescribes
                    </p>
                  </div>

                </div>
              </div>
              </div>
            </div>
        </div>
        
      </div>
    );
  }

    // --- STEP 2: Height & Weight -----------------------------------------------
  if (step === 2) {
    const totalInches =
      heightFeet && heightInches !== ""
        ? parseInt(heightFeet) * 12 + parseInt(heightInches)
        : 0;
    const bmi =
      totalInches > 0 && weight
        ? (parseFloat(weight) * 703) / (totalInches * totalInches)
        : 0;
    const getBmiInfo = (b: number) => {
      if (b < 18.5) return { label: "underweight range", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", sub: "text-blue-600", icon: "text-blue-500" };
      if (b < 25)   return { label: "normal range",      bg: "bg-green-50", border: "border-green-200", text: "text-green-700", sub: "text-green-600", icon: "text-green-500" };
      if (b < 30)   return { label: "overweight range",  bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", sub: "text-amber-600", icon: "text-amber-500" };
      return           { label: "obese range",          bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", sub: "text-amber-600", icon: "text-amber-500" };
    };
    const bmiInfo = bmi > 0 ? getBmiInfo(bmi) : null;

    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(1)} />

        <div className="max-w-xl mx-auto px-5 py-10">
          <div className="mb-8">
            <div className="self-stretch flex items-start gap-3 md:gap-4">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-snug">
                Your dose depends on your body.
              </h1>
              <div className="relative overflow-hidden rounded-full h-[60px] w-[60px] min-w-[60px] border-2 border-white bg-gradient-to-br from-slate-100 to-slate-400 shadow-lg">
                <img src={doctorImage} alt="" className="h-full w-full object-cover object-center md:object-[center_35%]" />
              </div>
            </div>
            <p className="text-gray-500 text-base">
              These help your clinician calculate the safest, most effective dose.
            </p>
          </div>

          <div className="space-y-4 mb-5">
            {/* Height dropdowns */}
            <div className="grid grid-cols-2 gap-3">
              <Select value={heightFeet} onValueChange={setHeightFeet}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="Feet" />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {[3, 4, 5, 6, 7, 8].map((f) => (
                    <SelectItem key={f} value={f.toString()} className={QUIZ_SELECT_ITEM}>
                      {f} ft
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={heightInches} onValueChange={setHeightInches}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="Inches" />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {Array.from({ length: 12 }, (_, i) => i).map((inch) => (
                    <SelectItem key={inch} value={inch.toString()} className={QUIZ_SELECT_ITEM}>
                      {inch} in
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Weight floating label */}
            <div className="relative">
              <label className="absolute left-4 top-2.5 text-xs text-gray-400 font-medium pointer-events-none z-10">
                Weight (lbs)
              </label>
              <Input
                type="number"
                min="50"
                max="800"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder=""
                className="h-16 pt-6 pb-2 px-4 border-2 border-gray-200 rounded-xl text-lg font-semibold focus-visible:border-primary focus-visible:ring-0"
              />
            </div>
            <p className="flex items-center gap-1.5 text-sm text-gray-400 -mt-1">
              <Lock size={13} />
              Private &amp; secure.
            </p>
            {!weight && (
            <div className="!mt-12">
              <div className="flex  flex-1 self-stretch inline-flex w-full items-start justify-start gap-4 rounded-xl border border-gray-200 px-4 py-3 bg-white w-full gap-4">
                <div className="relative h-4 w-4 shrink-0 md:h-4 md:w-4 text-gray-500">
                  <InfoIcon size={20}/>
                </div>
                <div className="flex flex-1 flex-col items-start justify-start gap-1">
                  <p className="w-full text-[11px] leading-4 font-normal pr-2 md:pr-8 md:text-xs text-gray-800">
                    Why BMI?
                  </p>
                  <p className="w-full text-[10px] leading-4 font-normal text-gray-700 md:text-xs">
                    Your height & weight calculate BMI — one of several factors your clinician uses to personalize your plan.
                  </p>

                </div>

              </div>
            </div>
            )}
          </div>

          {/* BMI card */}
          {bmiInfo && (
            <div className={`mb-6 p-4 rounded-xl ${bmiInfo.bg} border ${bmiInfo.border} flex items-start gap-3`}>
              <span className={`mt-0.5 text-lg leading-none ${bmiInfo.icon}`}>?</span>
              <div>
                <p className={`text-sm font-bold ${bmiInfo.text}`}>
                  Your BMI is {bmi.toFixed(1)} ({bmiInfo.label}).
                </p>
                <p className={`text-sm mt-0.5 ${bmiInfo.sub}`}>
                  Even modest weight loss can improve health. Your plan is personalized beyond BMI.
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleStep4Continue}
            disabled={!heightFeet || heightInches === "" || !weight}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Next
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

    // --- STEP 3: Goal Weight ---------------------------------------------------
  if (step === 3) {
    const weightLossPct =
      weight && goalWeight && parseFloat(weight) > parseFloat(goalWeight)
        ? Math.round(
            ((parseFloat(weight) - parseFloat(goalWeight)) / parseFloat(weight)) * 100
          )
        : 0;

    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(2)} />

        <div className="max-w-xl mx-auto px-5 py-10">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-snug">
              What's your target weight?
            </h1>
            <p className="text-gray-500 text-base">
              Your target helps set your medication, dose &amp; timeline.
            </p>
          </div>

          <div className="mb-3">
            {/* Floating label input */}
            <div className="relative">
              <label className="absolute left-4 top-2.5 text-xs text-gray-400 font-medium pointer-events-none z-10">
                Goal Weight
              </label>
              <Input
                type="number"
                min="50"
                max={weight ? parseFloat(weight) - 1 : 800}
                value={goalWeight}
                onChange={(e) => {
                  const v = e.target.value;
                  setGoalWeight(v);
                  if (v && weight) {
                    const goal = parseFloat(v);
                    const curr = parseFloat(weight);
                    setGoalWeightError(
                      goal >= curr
                        ? `Goal must be less than current weight (${curr} lbs)`
                        : ""
                    );
                  } else {
                    setGoalWeightError("");
                  }
                }}
                placeholder=""
                className={`h-16 pt-6 pb-2 px-4 border-2 rounded-xl text-lg font-semibold focus-visible:ring-0 ${
                  goalWeightError
                    ? "border-red-400 focus-visible:border-red-400"
                    : "border-gray-200 focus-visible:border-primary"
                }`}
              />
            </div>
            {goalWeightError ? (
              <p className="text-sm text-red-500 mt-2">{goalWeightError}</p>
            ) : (
              <p className="flex items-center gap-1.5 text-sm text-gray-400 mt-2">
                <Info size={13} />
                You can always adjust later.
              </p>
            )}
          </div>

          {/* Weight loss info card */}
          {weightLossPct > 0 && (
            <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Info size={13} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-blue-700">
                  Get moving: lose {weightLossPct}% of your weight
                </p>
                <p className="text-sm text-blue-600 mt-0.5">
                  We'll guide this with a phased, step-by-step approach.
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleStep5Continue}
            disabled={!goalWeight || !!goalWeightError}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Next
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

    // --- STEP 4: Medication Month -----------------------------------------------
  if (step === 4) {
   
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(3)} />

        <div className="max-w-xl mx-auto px-5 py-12">
          <div className=" mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              What pace feels right for you?
            </h1>
            <p className="text-gray-500 text-base">
              Your pace determines how quickly your clinician can increase your dose and how it's tailored to you.
            </p>
          </div>

          <div className="space-y-3">

            <button
              onClick={() => handlePlanSelect('3-months')}
              className={`w-full flex items-center gap-4 p-5 text-left rounded-2xl border-2 transition-all duration-200 active:scale-[0.98]
                ${
                  selectedPlan1 === '3-months'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-base md:text-lg text-gray-700">
                  3 Months
                </p>

                <p className="text-sm text-gray-500 mt-0.5">
                  Faster results
                </p>
              </div>
            </button>

            <button
              onClick={() => handlePlanSelect('6-months')}
              className={`w-full flex items-center gap-4 p-5 text-left rounded-2xl border-2 transition-all duration-200 active:scale-[0.98]
                ${
                  selectedPlan1 === '6-months'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-base md:text-lg text-gray-700">
                  6 Months
                </p>

                <p className="text-sm text-gray-500 mt-0.5">
                  Steady & sustainable
                </p>
              </div>
            </button>

            <button
              onClick={() => handlePlanSelect('12-months')}
              className={`w-full flex items-center gap-4 p-5 text-left rounded-2xl border-2 transition-all duration-200 active:scale-[0.98]
                ${
                  selectedPlan1 === '12-months'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-base md:text-lg text-gray-700">
                  12 Months
                </p>

                <p className="text-sm text-gray-500 mt-0.5">
                  Gentle & gradual
                </p>
              </div>
            </button>

            <button
              onClick={() => handlePlanSelect('12-months')}
              className={`w-full flex items-center gap-4 p-5 text-left rounded-2xl border-2 transition-all duration-200 active:scale-[0.98]
                ${
                  selectedPlan1 === 'help-me-choose'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-base md:text-lg text-gray-700">
                  Help me choose
                </p>

                <p className="text-sm text-gray-500 mt-0.5">
                  Matched to your body & target weight
                </p>
              </div>
            </button>

          </div>
          <button
            type="button"
            onClick={handleStep11Continue}
            disabled={!heightFeet || heightInches === "" || !weight}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] mt-6"
          >
            Next
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

   // --- STEP 5: Medication Graph -----------------------------------------------

  if (step === 5) {

    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(4)} />
   
        <div className="max-w-xl mx-auto p-4 select-none pt-4">
          
          {/* --- MAIN GRAPH CARD CONTAINER --- */}
          <div className="w-full bg-[#e3d09e] rounded-[32px] text-white overflow-hidden relative shadow-lg min-h-[480px] flex flex-col justify-between pb-6">
            
            {/* Header Text Section */}
            <div className="p-6">
              <h2 className="text-[32px] font-medium leading-tight tracking-tight flex flex-wrap items-center gap-x-2">
                <span>Lose</span>
                <span className="font-semibold tabular-nums transition-all duration-300">
                  {computedLoseLbs} lbs
                </span>
              </h2>
              <h2 className="text-[32px] font-medium leading-tight tracking-tight mt-1 flex items-center gap-2">
                <span>in</span>
                <span className="bg-primary text-primary-foreground px-3 py-0.5 rounded-xl font-semibold inline-block transition-all duration-300">
                  {activeData.months} months
                </span>
              </h2>
              
              <p className="text-sm opacity-80 font-normal leading-relaxed max-w-[310px] mt-4">
                Members with your profile have hit this goal. Your dose, plan & timeline are calibrated to match.
              </p>
            </div>

            {/* Dynamic Graph Section */}
            <div className="relative w-full h-[309px] mt-4 self-end">
              
              {/* SVG Canvas for Lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 343" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Vertical Dotted Guide Timelines */}
                <line x1="75" y1="140" x2="75" y2="310" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="180" y1="180" x2="180" y2="310" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="285 "y1="220" x2="285" y2="310" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />

                {/* GLP-1 Line */}
                <path
                  d={activeData.glp1Path}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-graphLine"
                />

                {/* Area Fill */}
                <path
                  d={`${activeData.remedyPath} L 360,280 L -10,280 Z`}
                  fill="url(#areaGradient)"
                  className={`transition-opacity duration-700 ${
                    showGraphContent ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Main Remedy Line */}
                <path
                  d={activeData.remedyPath}
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="animate-graphLine"
                />
              </svg>

              {/* 1. Starting Weight Badge - Keeps real 'weight' state value static */}
              <div
                  className={`absolute left-[21%] top-[130px] 
                  -translate-x-1/2 -translate-y-full flex flex-col items-center
                  transition-all duration-500 delay-200
                  ${
                    showGraphContent
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75'
                  }`}
                >
                <div className="bg-primary text-primary-foreground px-2.5 py-1.5 rounded-full text-center min-w-[48px] shadow-sm">
                  <p className="text-xs font-bold tabular-nums transition-all duration-300">
                    {startWeightNum}
                  </p>
                  <p className="text-[9px] opacity-70 font-medium">Lbs</p>
                </div>
              </div>

              {/* 2. GLP-1 Standard Plateau Pointer Dot Indicator */}
              <div
                style={{
                  left: `79%`,
                  top: `175px`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center
                transition-all duration-700 delay-300
                ${
                  showGraphContent
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-75'
                }`}
              >
                <div className="absolute bottom-4 text-center whitespace-nowrap">
                  <p className="text-[10px] font-semibold text-white tracking-wide">
                    GLP-1
                  </p>

                  <p className="text-[10px] opacity-80 text-white font-medium">
                    Alone
                  </p>
                </div>

                <div className="w-3.5 h-3.5 bg-white rounded-full shadow-md" />
              </div>

              {/* 3. Target Goal Badge - Keeps real 'goalWeight' state value static */}
              <div
                  className={`absolute left-[79%] bottom-[48px]
                  -translate-x-1/2 flex flex-col items-center
                  transition-all duration-700 delay-500
                  ${
                    showGraphContent
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75'
                  }`}
                >
                <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-[20px] text-center min-w-[90px] shadow-md border border-white/5 backdrop-blur-sm">
                  <p className="text-[11px] font-serif opacity-90 tracking-wide font-medium">NEXTVIAL</p>
                  <p className="text-xl font-bold leading-none my-0.5 tabular-nums transition-all duration-300">
                    {goalWeightNum} <span className="text-xs font-normal">Lbs</span>
                  </p>
                  <p className="text-[9px] opacity-80 tracking-wide font-medium">Your goal</p>
                </div>
                
              </div>

              {/* --- BOTTOM X-AXIS LABELS --- */}
              <div className="absolute bottom-0 inset-x-0 flex justify-between px-6 text-[11px] font-medium opacity-80 tracking-wide max-w-[88%] md:max-w-[432px] mx-auto">
                <span className="w-16 text-center">Today</span>
                <span className="w-16 text-center tabular-nums transition-all duration-300">
                  {activeData.midpointLabel}
                </span>
                <span className="w-16 text-center transition-all duration-300">
                  {activeData.targetDate}
                </span>
              </div>

            </div>
          </div>

          {/* Action CTAs */}
          <button
            type="button"
            onClick={handleStep12Continue}
            disabled={!heightFeet || heightInches === "" || !weight}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] mt-6"
          >
            See my plan
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // --- STEP 6: better result ---------------------------------------
  if (step === 6) {
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(5)} />

        <div className="max-w-xl mx-auto px-5 py-12 pt-4">
          <div className=" mb-10">
            <h1 className="text-2xl md:text-3xl font-medium text-gray-900 mb-2">
              <span className="font-semibold">58% better results</span> than standard GLP-1 alone — clinically backed.
            </h1>
            {/* <p className="text-gray-500 text-base">
              This helps our doctors understand your current medication status
            </p> */}
          </div>

          <div className="space-y-3">
            <div className="w-full bg-gradient-to-b from-[#1a1a1a] via-[#d2ba7a]/85 to-[#f3e7c5] rounded-3xl p-6 pb-0 overflow-hidden">
            
            {/* Split Comparison Columns */}
            <div className="grid grid-cols-[124px_100px] gap-6 justify-center">
              
              <div className="flex flex-col gap-4">
                <div>
                    <img src={forbes} alt="" className="h-16 object-contain" />
                </div>
             
                {/* Left Column: Remedy High Performer Card */}
                <div className="bg-[#b89647] rounded-2xl p-4 flex flex-col justify-between relative shadow-sm border border-white/10">
                  
                  {/* Brand Identifier Header */}
                  <div className="text-center pt-1">
                    <span className="text-lg font-serif tracking-wide font-bold text-white">
                      NEXTVIAL
                    </span>
                  </div>

                  {/* Overlapping Floating Assets Graphic Cluster */}
                  <div className=" mt-2">
                    <img src={doctorcollage} alt="" className="w-full object-contain" />
                  </div>

                  {/* Metric Value Footer */}
                  <div className="pt-2  text-white">
                    <p className="text-[10px] uppercase tracking-wider text-white font-semibold">up to</p>
                    <p className="text-3xl md:text-4xl font-bold leading-none tracking-tight flex items-baseline gap-0.5 tabular-nums">
                      40<span className="text-sm font-normal normal-case tracking-normal ml-0.5 opacity-95">lbs</span>
                    </p>
                  </div>
                </div>
               </div>
              {/* Right Column: Standard GLP-1 Base Card */}
              <div className=" text-slate-800 flex flex-col gap-2 justify-end">
                
                {/* Description Header */}
                
                  <p className="text-sm text-gray-700 text-center leading-tight">
                    GLP-1 Meds <span className="block text-sm text-gray-700">(only)</span>
                  </p>
                
                <div className="bg-[#f3e7c5] rounded-2xl pt-0.5 pb-4 w-full -mb-1.5">

                {/* Minimal Single Injection Vial Graphic */}
                <div className="my-4 flex justify-center items-center h-20">
                  <div className="relative flex items-end gap-1.5">
                    <img src={glpsyringe} alt="" />
                    {/* <div className="w-2 h-14 bg-slate-200 border border-slate-300 rounded-t-xs" /> */}
                  </div>
                </div>

                {/* Metric Value Footer */}
                <div className="pt-2 px-4">
                  <p className="text-[10px] uppercase tracking-wider text-slate-700 font-semibold">up to</p>
                  <p className="text-3xl md:text-4xl font-bold text-slate-700 leading-none tracking-tight flex items-baseline gap-0.5 tabular-nums">
                    24<span className="text-sm font-normal normal-case tracking-normal ml-0.5 text-slate-700">lbs</span>
                  </p>
                </div>
                </div>
              </div>

            </div>
          </div>

          {/* --- CLINICAL BACKING FOOTER COMPLIANCE CITATION TEXT --- */}
          <div className="!mt-6 px-1">
            <p className="text-[10px] md:text-[11px] text-gray-400 font-normal leading-relaxed text-left tracking-normal">
              Results are based on self-reported data from ~300,000 NEXTVIAL Meds members on personalized treatment plans, including compounded GLP-1 medications and clinician consultations. Members reported their weight on their initial medical intake questionnaire and every 3-4 weeks thereafter. Individual results may vary. Stats compared to outcomes reported for GLP-1 medications alone in Rodriguez P., et al. (2024). "Semaglutide vs Tirzepatide for Weight Loss in Adults with Overweight or Obesity," <span className="italic">JAMA Internal Medicine</span>.
            </p>
          </div>
            
          </div>
          {/* Action CTAs */}
          <div className="mt-auto md:mt-0 sticky bottom-0 z-10 pt-8 pb-6 bg-gradient-to-t from-white to-white/0 -mx-[calc(50vw-50%)] px-[calc(50vw-50%)]">
          <button
            type="button"
            onClick={handleStep13Continue}
            disabled={!heightFeet || heightInches === "" || !weight}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] mt-6"
          >
            See my plan
            <ArrowRight size={18} />
          </button>
          </div>
        </div>
      </div>
    );
  }

    // --- STEP 7: Currently Taking Meds? ---------------------------------------
  if (step === 7) {
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(6)} />

        <div className="max-w-xl mx-auto px-5 py-12">
          <div className=" mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Have you used weight loss medication in the past month?
            </h1>
            <p className="text-gray-500 text-base">
              So your clinician can skip what hasn't worked and prescribe what will.
            </p>
          </div>

          <div className="space-y-3">
          {/* Option 1: No previous medication */}
            <button
              type="button"
              onClick={() => setMedicationStatus('none')}
              className={`w-full flex items-center p-5 text-left rounded-2xl border transition-all duration-200 active:scale-[0.99]
                ${
                  medicationStatus === 'none'
                    ? 'border-primary border-[2px] bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-base text-gray-900">
                  No, I'm new to this
                </p>
              </div>
            </button>

            {/* Option 2: GLP-1 Experience */}
            <button
              type="button"
              onClick={() => setMedicationStatus('glp1')}
              className={`w-full flex items-center p-5 text-left rounded-2xl border transition-all duration-200 active:scale-[0.99]
                ${
                  medicationStatus === 'glp1'
                    ? 'border-primary border-[2px] bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-base text-gray-900">
                  Yes — I've tried GLP-1s
                </p>
              </div>
            </button>

            {/* Option 3: Other Weight Loss Medications */}
            <button
              type="button"
              onClick={() => setMedicationStatus('other')}
              className={`w-full flex items-center p-5 text-left rounded-2xl border transition-all duration-200 active:scale-[0.99]
                ${
                  medicationStatus === 'other'
                    ? 'border-primary border-[2px] bg-primary/5 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-base text-gray-900">
                  Yes — I've tried other weight loss meds
                </p>
              </div>
            </button>
          </div>

          {/* --- DYNAMIC CONDITIONAL TEXTAREA SECTION --- */}
          {/* Rendered smooth tracking entry field if the 2nd or 3rd option is chosen */}
          {(medicationStatus === 'glp1' || medicationStatus === 'other') && (
            <div className="mt-8 space-y-2 animate-fadeIn transition-all duration-300">
              <label 
                htmlFor="med-details" 
                className="block text-sm font-medium text-gray-700 font-sans"
              >
                If you've tried any medications, you can share details below (optional).
              </label>
              <textarea
                id="med-details"
                rows={4}
                value={medicationDetails}
                onChange={(e) => setMedicationDetails(e.target.value)}
                placeholder="e.g., Phentermine 15 mg daily"
                className="w-full rounded-2xl border border-gray-200 p-4 text-base placeholder-gray-400 text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none shadow-xs bg-white"
              />
            </div>
          )}

          {/* Step Progression Submit Trigger Action */}
          <button
            type="button"
            onClick={handleStep14Continue}
            disabled={!medicationStatus || !heightFeet || heightInches === "" || !weight}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] mt-6 shadow-xs"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
        
      </div>
    );
  }

  // --- STEP 8: Personal Information -----------------------------------------
  if (step === 8) {
    const isStep2Valid =
      state && gender && dobMonth && dobDay && dobYear;
const options = ['female', 'male'];
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(7)} />

        <div className="max-w-xl mx-auto px-5 py-8">
          <div className="self-stretch flex items-start gap-3 md:gap-4 mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-snug">
                Almost there — your clinician just needs a few quick details.
              </h1>
              <div className="relative overflow-hidden rounded-full h-[60px] w-[60px] min-w-[60px] border-2 border-white bg-gradient-to-br from-slate-100 to-slate-400 shadow-lg">
                <img src={doctorImage} alt="" className="h-full w-full object-cover object-center md:object-[center_35%]" />
              </div>
          </div>

          {/* Gender */}

          <div className="w-full flex flex-col justify-start items-start select-none">
            {/* Top Section Label Context */}
            <label className="block text-slate-900 text-base font-medium mb-3">
              Sex assigned at birth:
            </label>

            {/* Button Group Row Container */}
            <div className="w-full flex items-center">
              {options.map((option, index) => {
                const isSelected = gender === option;
                const isFirst = index === 0;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGender(option)}
                    className={`
                      flex-1 h-14 font-medium text-base text-center transition-all duration-150 relative
                      ${isFirst ? 'rounded-l-[12px]' : 'rounded-r-[12px] -ml-[1px]'}
                      ${
                        isSelected
                          ? 'border-primary border-2 bg-primary/5 text-gray-900 font-semibold z-10'
                          : 'border-gray-300 border-2 text-slate-600 hover:bg-gray-50 z-0'
                      }
                    `}
                  >
                    <span className="capitalize">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Subtext Disclaimer Component Footer with Micro Indicator */}
            <div className="flex items-center gap-1.5 mt-2 px-1 text-slate-500">
              <Stethoscope size={13} className="text-slate-400 stroke-[2.2]" />
              <span className="justify-start text-gray-600 text-xs font-normal leading-4">
                Helps your clinician personalize your dosing
              </span>
            </div>
          </div>
          <div className="space-y-6 mt-3">
            <div>
              <label className="block text-slate-900 text-base font-medium mb-3">
                Date of Birth:</label>
                {/* Styled Pixel Perfect Main Input Box */}
              <div className="w-full relative">
                <input
                  type="text"
                  maxLength={10} // Constraints characters explicitly to "MM/DD/YYYY"
                  inputMode="numeric"
                  value={displayValue}
                  onChange={handleInputChange}
                  placeholder="MM/DD/YYYY"
                  className="w-full h-14 rounded-[12px] border  px-5 text-base text-gray-900 placeholder-slate-400 font-normal outline-none transition-all duration-150 bg-white focus:border-primary focus:border-2 border-gray-300"
                />
              </div>

              {/* Dynamic Subtext Age Guide Footer with Info Indicator */}
              <div className="flex items-center gap-1.5 mt-2 px-1 text-slate-500">
                <Info size={14} className="text-slate-400 stroke-[2.2]" />
                <span className="justify-start text-gray-600 text-xs font-normal leading-4">
                  Ages 18-75 are eligible for treatment
                </span>
              </div>
            </div>
          </div>
            

          <div className="space-y-6 mt-3">
            {/* State */}
            <div className="space-y-1.5">
              {/* <Label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                State of residence
              </Label> */}
              <Select value={state} onValueChange={setState}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="Select your state..." />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {US_STATES.map((s) => (
                    <SelectItem
                      key={s}
                      value={s}
                      className={QUIZ_SELECT_ITEM}
                    >
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-1.5 mt-2 px-1 text-slate-500">
                <Info size={14} className="text-slate-400 stroke-[2.2]" />
                <span className="justify-start text-gray-600 text-xs font-normal leading-4">
                  Ensures your provider is licensed in your state
                </span>
              </div>
            </div>

            {/* Name */}
            {/* <div className="space-y-1.5">
              <Label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Your name
              </Label>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="h-12 border-2 border-gray-200 rounded-xl focus-visible:border-primary focus-visible:ring-0"
                />
                <Input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="h-12 border-2 border-gray-200 rounded-xl focus-visible:border-primary focus-visible:ring-0"
                />
              </div>
            </div> */}

            

            {/* Email */}
            {/* <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Email address
              </Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 border-2 border-gray-200 rounded-xl focus-visible:border-primary focus-visible:ring-0"
              />
              <label className="flex items-start gap-2.5 mt-1.5 cursor-pointer">
                <Checkbox
                  checked={emailConsent}
                  onCheckedChange={(c) => setEmailConsent(c as boolean)}
                  className="mt-0.5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I agree to receive doctor correspondence and messaging from
                  Nextvial to the email address provided.
                </span>
              </label>
            </div> */}

            {/* Phone */}
            {/* <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Mobile number
              </Label>
              <Input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="(000) 000-0000"
                maxLength={14}
                className="h-12 border-2 border-gray-200 rounded-xl focus-visible:border-primary focus-visible:ring-0"
              />
            </div> */}

            {/* SMS Consent */}
            {/* <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Can we text you about your prescription?
              </Label>
              <p className="text-xs text-gray-400">
                (tracking, refill, and doctor messages)
              </p>
              <div className="grid grid-cols-2 gap-3 mt-1">
                {["yes", "no"].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSmsConsent(v)}
                    className={`h-12 rounded-xl border-2 font-semibold capitalize transition-all duration-200 ${
                      smsConsent === v
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-gray-200 text-gray-600 hover:border-primary/60"
                    }`}
                  >
                    {v === "yes" ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div> */}

            {/* <hr className="border-gray-100" /> */}

            {/* SMS Legal Consents */}
            {/* <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsTransactional}
                  onChange={(e) => setSmsTransactional(e.target.checked)}
                  className="mt-0.5 w-4 h-4 cursor-pointer accent-primary flex-shrink-0"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I consent to receive non-marketing text messages from Nextvial
                  regarding order updates, shipping, and doctor communication.
                  Msg frequency varies. Msg &amp; data rates may apply. Reply
                  HELP for help, STOP to opt out.
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsMarketing}
                  onChange={(e) => setSmsMarketing(e.target.checked)}
                  className="mt-0.5 w-4 h-4 cursor-pointer accent-primary flex-shrink-0"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I consent to receive marketing text messages from Nextvial
                  regarding promotions and special offers. Msg frequency varies.
                  Msg &amp; data rates may apply. Reply HELP for help, STOP to
                  opt out.
                </span>
              </label>
            </div> */}

            {/* <div className="flex gap-4 text-xs justify-center flex-wrap">
              {[
                { label: "Privacy Policy", href: "https://nextvial.com/privacy/" },
                { label: "Terms & Conditions", href: "https://nextvial.com/terms/" },
                { label: "SMS Terms", href: "https://nextvial.com/sms-terms-and-conditions/" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div> */}

            <button
              type="button"
              onClick={handleStep2Continue}
              disabled={!isStep2Valid}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STEP 3: Date of Birth -------------------------------------------------
  if (step === 3) {
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(2)} />

        <div className="max-w-xl mx-auto px-5 py-12">
          <div className="text-center mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              What is your date of birth?
            </h1>
            <p className="text-gray-500 text-base">
              Our doctors use this to create the right treatment plan for you.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-10">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Month
              </Label>
              <Select value={dobMonth} onValueChange={setDobMonth}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="MM" />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {[
                    ["01","January"],["02","February"],["03","March"],
                    ["04","April"],["05","May"],["06","June"],
                    ["07","July"],["08","August"],["09","September"],
                    ["10","October"],["11","November"],["12","December"],
                  ].map(([val, label]) => (
                    <SelectItem key={val} value={val} className={QUIZ_SELECT_ITEM}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Day
              </Label>
              <Select value={dobDay} onValueChange={setDobDay}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="DD" />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <SelectItem
                      key={day}
                      value={day.toString().padStart(2, "0")}
                      className={QUIZ_SELECT_ITEM}
                    >
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Year
              </Label>
              <Select value={dobYear} onValueChange={setDobYear}>
                <SelectTrigger className={QUIZ_SELECT_TRIGGER}>
                  <SelectValue placeholder="YYYY" />
                </SelectTrigger>
                <SelectContent className={QUIZ_SELECT_CONTENT}>
                  {Array.from(
                    { length: 100 },
                    (_, i) => new Date().getFullYear() - 18 - i
                  ).map((year) => (
                    <SelectItem
                      key={year}
                      value={year.toString()}
                      className={QUIZ_SELECT_ITEM}
                    >
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStep3Continue}
            disabled={!dobMonth || !dobDay || !dobYear}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // // --- STEP 4: Height & Weight -----------------------------------------------
  // if (step === 4) {
  //   const totalInches =
  //     heightFeet && heightInches !== ""
  //       ? parseInt(heightFeet) * 12 + parseInt(heightInches)
  //       : 0;
  //   const bmi =
  //     totalInches > 0 && weight
  //       ? (parseFloat(weight) * 703) / (totalInches * totalInches)
  //       : 0;
  //   const getBmiInfo = (b: number) => {
  //     if (b < 18.5) return { label: "underweight range", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", sub: "text-blue-600", icon: "text-blue-500" };
  //     if (b < 25)   return { label: "normal range",      bg: "bg-green-50", border: "border-green-200", text: "text-green-700", sub: "text-green-600", icon: "text-green-500" };
  //     if (b < 30)   return { label: "overweight range",  bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", sub: "text-amber-600", icon: "text-amber-500" };
  //     return           { label: "obese range",          bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", sub: "text-amber-600", icon: "text-amber-500" };
  //   };
  //   const bmiInfo = bmi > 0 ? getBmiInfo(bmi) : null;

  //   return (
  //     <div className="min-h-screen bg-white">
  //       <QuizHeader step={step} onBack={() => setStep(3)} />

  //       <div className="max-w-xl mx-auto px-5 py-10">
  //         <div className="mb-8">
  //           <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-snug">
  //             Your dose depends on your body.
  //           </h1>
  //           <p className="text-gray-500 text-base">
  //             These help your clinician calculate the safest, most effective dose.
  //           </p>
  //         </div>

  //         <div className="space-y-4 mb-5">
  //           {/* Height dropdowns */}
  //           <div className="grid grid-cols-2 gap-3">
  //             <Select value={heightFeet} onValueChange={setHeightFeet}>
  //               <SelectTrigger className="h-14 border-2 border-gray-200 rounded-xl text-base focus:border-primary">
  //                 <SelectValue placeholder="Feet" />
  //               </SelectTrigger>
  //               <SelectContent>
  //                 {[3, 4, 5, 6, 7, 8].map((f) => (
  //                   <SelectItem key={f} value={f.toString()} className="cursor-pointer focus:bg-primary/10">
  //                     {f} ft
  //                   </SelectItem>
  //                 ))}
  //               </SelectContent>
  //             </Select>
  //             <Select value={heightInches} onValueChange={setHeightInches}>
  //               <SelectTrigger className="h-14 border-2 border-gray-200 rounded-xl text-base focus:border-primary">
  //                 <SelectValue placeholder="Inches" />
  //               </SelectTrigger>
  //               <SelectContent>
  //                 {Array.from({ length: 12 }, (_, i) => i).map((inch) => (
  //                   <SelectItem key={inch} value={inch.toString()} className="cursor-pointer focus:bg-primary/10">
  //                     {inch} in
  //                   </SelectItem>
  //                 ))}
  //               </SelectContent>
  //             </Select>
  //           </div>

  //           {/* Weight floating label */}
  //           <div className="relative">
  //             <label className="absolute left-4 top-2.5 text-xs text-gray-400 font-medium pointer-events-none z-10">
  //               Weight (lbs)
  //             </label>
  //             <Input
  //               type="number"
  //               min="50"
  //               max="800"
  //               value={weight}
  //               onChange={(e) => setWeight(e.target.value)}
  //               placeholder=""
  //               className="h-16 pt-6 pb-2 px-4 border-2 border-gray-200 rounded-xl text-lg font-semibold focus-visible:border-primary focus-visible:ring-0"
  //             />
  //           </div>
  //           <p className="flex items-center gap-1.5 text-sm text-gray-400 -mt-1">
  //             <Lock size={13} />
  //             Private &amp; secure.
  //           </p>
  //         </div>

  //         {/* BMI card */}
  //         {bmiInfo && (
  //           <div className={`mb-6 p-4 rounded-xl ${bmiInfo.bg} border ${bmiInfo.border} flex items-start gap-3`}>
  //             <span className={`mt-0.5 text-lg leading-none ${bmiInfo.icon}`}>?</span>
  //             <div>
  //               <p className={`text-sm font-bold ${bmiInfo.text}`}>
  //                 Your BMI is {bmi.toFixed(1)} ({bmiInfo.label}).
  //               </p>
  //               <p className={`text-sm mt-0.5 ${bmiInfo.sub}`}>
  //                 Even modest weight loss can improve health. Your plan is personalized beyond BMI.
  //               </p>
  //             </div>
  //           </div>
  //         )}

  //         <button
  //           type="button"
  //           onClick={handleStep4Continue}
  //           disabled={!heightFeet || heightInches === "" || !weight}
  //           className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
  //         >
  //           Next
  //           <ArrowRight size={18} />
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }



  // --- STEP 6: Results / Congrats --------------------------------------------
  if (step === 6) {
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(5)} />

        <div className="max-w-xl mx-auto px-5 py-10">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">??</div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Great news, {firstName}!
            </h1>
            <p className="text-gray-500 text-base mb-2">
              You meet the initial pre-qualifications.
            </p>
            <p className="text-lg font-bold text-primary">
              You are set to lose {calculateWeightLoss()} lbs!
            </p>
          </div>

          {/* Weight stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">
                Current weight
              </p>
              <p className="text-3xl font-extrabold text-gray-900">{weight}</p>
              <p className="text-sm text-gray-400 mt-1">lbs</p>
            </div>
            <div className="bg-primary/10 rounded-2xl p-6 text-center border border-primary/20">
              <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-2">
                Goal weight
              </p>
              <p className="text-3xl font-extrabold text-primary">{goalWeight}</p>
              <p className="text-sm text-primary/60 mt-1">lbs</p>
            </div>
          </div>

          {/* Plan steps */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
            <h2 className="font-bold text-gray-900 text-sm mb-4">
              {firstName}'s Medical Weight Loss Plan
            </h2>
            <div className="flex items-center justify-between gap-2">
              {[
                { label: "Medication\nDelivery", active: false },
                { label: "Ongoing\nSupport", active: false },
                { label: "Goal\nAchieved!", active: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex-1 flex flex-col items-center p-3 rounded-xl ${
                      item.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-white border border-gray-200"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold text-center leading-tight whitespace-pre-line ${
                        item.active ? "text-white" : "text-gray-600"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                  {i < 2 && (
                    <ArrowRight size={14} className="text-gray-300 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center leading-relaxed mb-8">
            These figures are for informational purposes only and not a
            guarantee of results. Your weight loss will depend on exercise,
            diet, and medication adherence.
          </p>

          <button
            type="button"
            onClick={handleStep6Continue}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Continue to next step
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }



  // --- STEP 8: Medication Type -----------------------------------------------
  if (step === 8) {
    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(7)} />

        <div className="max-w-xl mx-auto px-5 py-12">
          <div className="text-center mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Which medication are you currently taking?
            </h1>
            <p className="text-gray-500 text-base">
              Include drugs taken in the last 2 weeks only.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                value: "semaglutide",
                label: "Semaglutide",
                sublabel: "Compound, Ozempic, or Wegovy",
                emoji: "??",
              },
              {
                value: "tirzepatide",
                label: "Tirzepatide",
                sublabel: "Compound, Mounjaro, or Zepbound",
                emoji: "??",
              },
            ].map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                sublabel={opt.sublabel}
                emoji={opt.emoji}
                selected={selectedMedicationType === opt.value}
                onClick={() => handleStep8Selection(opt.value)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- STEP 9: Dosage Selection ----------------------------------------------
  if (step === 9) {
    const semaglutideDosages = ["0.25 mg", "0.5 mg", "1 mg", "1.5 mg", "2 mg", "2.5 mg"];
    const tirzepatideDosages = ["2.5 mg", "5 mg", "7.5 mg", "10 mg", "12.5 mg", "15 mg"];
    const dosageOptions =
      selectedMedicationType === "semaglutide" ? semaglutideDosages : tirzepatideDosages;
    const medicationName =
      selectedMedicationType === "semaglutide" ? "Semaglutide" : "Tirzepatide";

    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(8)} />

        <div className="max-w-xl mx-auto px-5 py-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Select your {medicationName} dosage
            </h1>
            <p className="text-gray-500 text-base">
              Choose your current or previous dosage
            </p>
          </div>

          {/* Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8 flex gap-3">
            <span className="text-xl flex-shrink-0">??</span>
            <p className="text-sm text-amber-800 leading-relaxed">
              To be approved for higher dosages, you must upload a photo of
              your current medication or prescription. Without this, our
              doctors must begin you at the starter dosage.
            </p>
          </div>

          <div className="space-y-2.5 mb-8">
            {dosageOptions.map((dosage) => (
              <OptionCard
                key={dosage}
                label={dosage}
                selected={selectedDosage === dosage}
                onClick={() => setSelectedDosage(dosage)}
              />
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-gray-50 rounded-2xl p-5 mb-8 border border-gray-100 space-y-3">
            {[
              "Same price at all dosage levels",
              "No hidden fees — everything included",
              "Initial telehealth visit included",
              "Prescription + medication",
              "24/7 patient support",
              "Monthly check-in with your doctor",
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 size={17} className="text-primary flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleStep9Continue}
            disabled={!selectedDosage}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // --- STEP 10: Final Product Selection -------------------------------------
  if (step === 10) {
    const isLoadingProducts = loadingSema || loadingTirz;

    return (
      <div className="min-h-screen bg-white">
        <QuizHeader step={step} onBack={() => setStep(8)} />

        <div className="max-w-xl mx-auto px-5 py-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Choose your medication
            </h1>
            <p className="text-gray-500 text-base">
              Select the GLP-1 that's right for your journey
            </p>
            {isLoadingProducts && (
              <p className="text-sm text-primary animate-pulse mt-2">
                Loading products...
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Semaglutide Card */}
            <div
              onClick={() => handleStep10Selection("semaglutide")}
              className={`cursor-pointer rounded-2xl border-2 overflow-hidden transition-all duration-200 active:scale-[0.98] hover:shadow-md ${
                selectedFinalMedication === "semaglutide"
                  ? "border-primary shadow-lg shadow-primary/20"
                  : "border-gray-200 hover:border-primary/60"
              }`}
            >
              <div className="p-5">
                <div className="relative w-40 h-40 mx-auto mb-4">
                  <img
                    src={productImage}
                    alt="Semaglutide"
                    className="w-full h-full object-contain drop-shadow-xl"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-1">
                  Semaglutide
                </h3>
                <p className="text-center mb-4">
                  {renderMedicationStartingPrice(
                    loadingSema,
                    semaFetchFailed,
                    semaglutideProducts,
                  )}
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>Compounded formulation for enhanced metabolic support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>Works on 1 GLP receptor</span>
                  </li>
                </ul>
                {selectedFinalMedication === "semaglutide" && (
                  <div className="mt-4 flex justify-center">
                    <CheckCircle2 className="text-primary" size={24} />
                  </div>
                )}
              </div>
            </div>

            {/* Tirzepatide Card */}
            <div
              onClick={() => handleStep10Selection("tirzepatide")}
              className={`cursor-pointer rounded-2xl border-2 overflow-hidden transition-all duration-200 active:scale-[0.98] hover:shadow-md ${
                selectedFinalMedication === "tirzepatide"
                  ? "border-primary shadow-lg shadow-primary/20"
                  : "border-gray-200 hover:border-primary/60"
              }`}
            >
              <div className="p-5">
                <div className="relative w-40 h-40 mx-auto mb-4">
                  <img
                    src={productImage}
                    alt="Tirzepatide"
                    className="w-full h-full object-contain drop-shadow-xl"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-1">
                  Tirzepatide
                </h3>
                <p className="text-center mb-4">
                  {renderMedicationStartingPrice(
                    loadingTirz,
                    tirzFetchFailed,
                    tirzepatideProducts,
                  )}
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>Compounded dual-action formulation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>Works on 2 GLP receptors for enhanced results</span>
                  </li>
                </ul>
                {selectedFinalMedication === "tirzepatide" && (
                  <div className="mt-4 flex justify-center">
                    <CheckCircle2 className="text-primary" size={24} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center leading-relaxed mt-6">
            Nextvial does not manufacture compounded medications. Actual product
            appearance may differ from images shown.
          </p>
        </div>
      </div>
    );
  }


  

  return null;
};

export default Questionnaire;