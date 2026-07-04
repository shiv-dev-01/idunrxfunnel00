import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";
import {
  formatPriceValue,
  getMarketingTotalSavingsUsd,
  getProductByPlanFromList,
  normalizeStateCode,
} from "@/lib/checkoutHelpers";

const STORAGE_KEY = "benalign_checkout_flow_v1";

export type MedicationType = "semaglutide" | "tirzepatide";

export interface QuestionnaireCheckoutState {
  medicationType: MedicationType;
  selectedDosage?: string;
  semaglutideProducts: any[];
  tirzepatideProducts: any[];
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  state?: string;
}

interface PersistedCheckout {
  medicationType: MedicationType;
  selectedPlan: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  state: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  zipCode: string;
  differentBilling: boolean;
  billingAddressLine1: string;
  billingAddressLine2: string;
  billingCity: string;
  billingState: string;
  billingZipCode: string;
  cardHolderName: string;
  couponCode: string;
  appliedCoupon: any | null;
  memberPrice: string | null;
}

type CheckoutFlowContextValue = {
  isHydrated: boolean;
  hydrateFromQuestionnaire: (data: QuestionnaireCheckoutState) => void;
  tryRestoreFromStorage: () => boolean;
  medicationType: MedicationType;
  setMedicationType: (t: MedicationType) => void;
  semaglutideProducts: any[];
  tirzepatideProducts: any[];
  medicationProducts: any[];
  loadingProducts: boolean;
  selectedPlan: string;
  setSelectedPlan: (p: string) => void;
  firstName: string;
  setFirstName: (v: string) => void;
  lastName: string;
  setLastName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  state: string;
  setState: (v: string) => void;
  cardNumber: string;
  setCardNumber: (v: string) => void;
  expiry: string;
  setExpiry: (v: string) => void;
  cvc: string;
  setCvc: (v: string) => void;
  addressLine1: string;
  setAddressLine1: (v: string) => void;
  addressLine2: string;
  setAddressLine2: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  zipCode: string;
  setZipCode: (v: string) => void;
  differentBilling: boolean;
  setDifferentBilling: (v: boolean) => void;
  billingAddressLine1: string;
  setBillingAddressLine1: (v: string) => void;
  billingAddressLine2: string;
  setBillingAddressLine2: (v: string) => void;
  billingCity: string;
  setBillingCity: (v: string) => void;
  billingState: string;
  setBillingState: (v: string) => void;
  billingZipCode: string;
  setBillingZipCode: (v: string) => void;
  cardHolderName: string;
  setCardHolderName: (v: string) => void;
  selectedProductId: number | null;
  setSelectedProductId: (id: number | null) => void;
  memberPrice: string | null;
  setMemberPrice: (v: string | null) => void;
  couponCode: string;
  setCouponCode: (v: string) => void;
  appliedCoupon: any | null;
  setAppliedCoupon: (v: any | null) => void;
  checkingCoupon: boolean;
  couponError: string;
  setCouponError: (v: string) => void;
  isSubmitting: boolean;
  errors: Record<string, string>;
  setErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  isEmailValid: boolean;
  setIsEmailValid: (v: boolean) => void;
  checkingMemberPrice: boolean;
  getProductByPlan: (planType: string) => any | null;
  calculateSavings: (planType: string) => number;
  calculateDiscountedPrice: (planType: string) => number | null;
  calculateFinalPrice: () => { subtotal: string; discount: string; total: string };
  getPricePerDay: () => string;
  getTotalSavingsDisplay: (planType: string) => number;
  getPlanShippingInterval: (planType: string) => string;
  productDisplayName: string;
  fetchSemaglutideProducts: () => Promise<void>;
  fetchTirzepatideProducts: () => Promise<void>;
  checkCouponCode: () => Promise<void>;
  removeCoupon: () => void;
  validateEmail: (e: string) => boolean;
  validateContactForm: () => boolean;
  validateShippingForm: () => boolean;
  validateCardForm: () => boolean;
  validateOrderBeforePayment: () => boolean;
  checkMemberPrice: (userEmail: string) => Promise<void>;
  submitOrder: (planOverride?: string) => Promise<void>;
  couponAutoAppliedRef: React.MutableRefObject<boolean>;
};

const CheckoutFlowContext = createContext<CheckoutFlowContextValue | null>(
  null,
);

export function CheckoutFlowProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isHydrated, setIsHydrated] = useState(false);
  const [medicationType, setMedicationTypeState] =
    useState<MedicationType>("tirzepatide");
  const [semaglutideProducts, setSemaglutideProducts] = useState<any[]>([]);
  const [tirzepatideProducts, setTirzepatideProducts] = useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState("12-month");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [differentBilling, setDifferentBilling] = useState(false);
  const [billingAddressLine1, setBillingAddressLine1] = useState("");
  const [billingAddressLine2, setBillingAddressLine2] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingState, setBillingState] = useState("");
  const [billingZipCode, setBillingZipCode] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");

  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [memberPrice, setMemberPrice] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<any | null>(null);
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [checkingMemberPrice, setCheckingMemberPrice] = useState(false);

  const couponAutoAppliedRef = useRef(false);

  const medicationProducts = useMemo(() => {
    return medicationType === "tirzepatide"
      ? tirzepatideProducts
      : semaglutideProducts;
  }, [medicationType, tirzepatideProducts, semaglutideProducts]);

  const productDisplayName =
    medicationType === "tirzepatide" ? "Tirzepatide" : "Semaglutide";

  const persist = useCallback(() => {
    if (!isHydrated) return;
    try {
      const payload: PersistedCheckout = {
        medicationType,
        selectedPlan,
        firstName,
        lastName,
        phone,
        email,
        state,
        addressLine1,
        addressLine2,
        city,
        zipCode,
        differentBilling,
        billingAddressLine1,
        billingAddressLine2,
        billingCity,
        billingState,
        billingZipCode,
        cardHolderName,
        couponCode,
        appliedCoupon,
        memberPrice,
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore quota */
    }
  }, [
    isHydrated,
    medicationType,
    selectedPlan,
    firstName,
    lastName,
    phone,
    email,
    state,
    addressLine1,
    addressLine2,
    city,
    zipCode,
    differentBilling,
    billingAddressLine1,
    billingAddressLine2,
    billingCity,
    billingState,
    billingZipCode,
    cardHolderName,
    couponCode,
    appliedCoupon,
    memberPrice,
  ]);

  useEffect(() => {
    persist();
  }, [persist]);

  const validateEmail = useCallback((em: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
  }, []);

  const isSemaglutideProduct = useCallback((p: any) => {
    const sku = String(p?.sku || "").toLowerCase();
    const name = String(p?.product_name || "").toLowerCase();
    return (
      // Prefer explicit naming, but also fall back to "Compounded GLP-1" without GIP.
      // Some Semaglutide SKUs are not prefixed with "sema"/"semaglutide" (e.g. "SG-MAINT-S3...").
      sku.includes("semaginj") ||
      name.includes("semaglutide") ||
      (name.includes("glp-1") && !name.includes("gip"))
    );
  }, []);

  const isTirzepatideProduct = useCallback((p: any) => {
    const sku = String(p?.sku || "").toLowerCase();
    const name = String(p?.product_name || "").toLowerCase();
    return (
      sku.includes("tirz") ||
      name.includes("tirzepatide") ||
      // "Advanced GLP-1 + GIP" products (including TZ-MAINT-S2-A) will match here.
      (name.includes("glp-1") && name.includes("gip")) ||
      name.includes("+ gip")
    );
  }, []);

  const fetchSemaglutideProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const response = await axios.get(
        "https://panel.whitelabelmd.com/nextvial/api/get_all_sema",
      );
      if (response.data.status === 1) {
        const list = Array.isArray(response.data.data) ? response.data.data : [];
        setSemaglutideProducts(list.filter(isSemaglutideProduct));
      }
    } catch (e) {
      console.error("Error fetching semaglutide products:", e);
    } finally {
      setLoadingProducts(false);
    }
  }, [isSemaglutideProduct]);

  const fetchTirzepatideProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const response = await axios.get(
        "https://panel.whitelabelmd.com/nextvial/api/get_all_tirz",
      );
      if (response.data.status === 1) {
        const list = Array.isArray(response.data.data) ? response.data.data : [];
        setTirzepatideProducts(list.filter(isTirzepatideProduct));
      }
    } catch (e) {
      console.error("Error fetching tirzepatide products:", e);
    } finally {
      setLoadingProducts(false);
    }
  }, [isTirzepatideProduct]);

  const hydrateFromQuestionnaire = useCallback(
    (data: QuestionnaireCheckoutState) => {
      setMedicationTypeState(data.medicationType);
      setSemaglutideProducts(data.semaglutideProducts || []);
      setTirzepatideProducts(data.tirzepatideProducts || []);
      if (data.firstName) setFirstName(data.firstName);
      if (data.lastName) setLastName(data.lastName);
      if (data.phone) setPhone(data.phone);
      if (data.email) {
        setEmail(data.email);
        if (validateEmail(data.email)) setIsEmailValid(true);
      }
      if (data.state) setState(normalizeStateCode(data.state));
      setIsHydrated(true);
    },
    [validateEmail],
  );

  const tryRestoreFromStorage = useCallback(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw) as PersistedCheckout;
      if (!p.medicationType) return false;
      setMedicationTypeState(p.medicationType);
      setSelectedPlan(p.selectedPlan || "12-month");
      setFirstName(p.firstName || "");
      setLastName(p.lastName || "");
      setPhone(p.phone || "");
      setEmail(p.email || "");
      setState(p.state ? normalizeStateCode(p.state) : "");
      setAddressLine1(p.addressLine1 || "");
      setAddressLine2(p.addressLine2 || "");
      setCity(p.city || "");
      setZipCode(p.zipCode || "");
      setDifferentBilling(!!p.differentBilling);
      setBillingAddressLine1(p.billingAddressLine1 || "");
      setBillingAddressLine2(p.billingAddressLine2 || "");
      setBillingCity(p.billingCity || "");
      setBillingState(p.billingState || "");
      setBillingZipCode(p.billingZipCode || "");
      setCardHolderName(p.cardHolderName || "");
      setCouponCode(p.couponCode || "");
      setAppliedCoupon(p.appliedCoupon ?? null);
      setMemberPrice(p.memberPrice ?? null);
      if (p.email && validateEmail(p.email)) setIsEmailValid(true);
      setIsHydrated(true);
      return true;
    } catch {
      return false;
    }
  }, [validateEmail]);

  const setMedicationType = useCallback(
    (t: MedicationType) => {
      setMedicationTypeState(t);
      setMemberPrice(null);
      setAppliedCoupon(null);
      setCouponError("");
      couponAutoAppliedRef.current = false;
    },
    [],
  );

  useEffect(() => {
    if (!isHydrated) return;
    const needSema = semaglutideProducts.length === 0;
    const needTirz = tirzepatideProducts.length === 0;
    if (medicationType === "semaglutide" && needSema) void fetchSemaglutideProducts();
    if (medicationType === "tirzepatide" && needTirz) void fetchTirzepatideProducts();
  }, [
    isHydrated,
    medicationType,
    semaglutideProducts.length,
    tirzepatideProducts.length,
    fetchSemaglutideProducts,
    fetchTirzepatideProducts,
  ]);

  const getProductByPlan = useCallback(
    (planType: string) =>
      getProductByPlanFromList(medicationProducts, planType),
    [medicationProducts],
  );

  const getPerMonthPrice = useCallback(
    (planType: string): number => {
      const product = getProductByPlanFromList(medicationProducts, planType);
      if (!product) return 0;
      const totalPrice = parseFloat(product.price);
      const months =
        planType === "monthly"
          ? 1
          : planType === "3-month"
            ? 3
            : planType === "6-month"
              ? 6
              : planType === "12-month"
                ? 12
                : 1;
      return totalPrice / months;
    },
    [medicationProducts],
  );

  const calculateSavings = useCallback(
    (planType: string) =>
      getMarketingTotalSavingsUsd(medicationType, planType),
    [medicationType],
  );

  const calculateDiscountedPrice = useCallback(
    (planType: string): number | null => {
      const product = getProductByPlanFromList(medicationProducts, planType);
      if (!product) return null;
      let subtotal =
        memberPrice && planType === "monthly"
          ? parseFloat(memberPrice)
          : parseFloat(product.price);
      if (appliedCoupon) {
        if (
          appliedCoupon.discount_percent &&
          parseFloat(appliedCoupon.discount_percent) > 0
        ) {
          return Math.max(
            0,
            subtotal -
              (subtotal * parseFloat(appliedCoupon.discount_percent)) / 100,
          );
        }
        if (
          appliedCoupon.discount_amount &&
          parseFloat(appliedCoupon.discount_amount) > 0
        ) {
          return Math.max(
            0,
            subtotal - parseFloat(appliedCoupon.discount_amount),
          );
        }
      }
      return subtotal;
    },
    [medicationProducts, memberPrice, appliedCoupon],
  );

  const calculateFinalPrice = useCallback(() => {
    const product = getProductByPlanFromList(medicationProducts, selectedPlan);
    if (!product)
      return { subtotal: "0.00", discount: "0.00", total: "0.00" };

    let subtotal =
      memberPrice && selectedPlan === "monthly"
        ? parseFloat(memberPrice)
        : parseFloat(product.price);

    let discount = 0;
    if (appliedCoupon) {
      if (
        appliedCoupon.discount_percent &&
        parseFloat(appliedCoupon.discount_percent) > 0
      ) {
        discount =
          (subtotal * parseFloat(appliedCoupon.discount_percent)) / 100;
      } else if (
        appliedCoupon.discount_amount &&
        parseFloat(appliedCoupon.discount_amount) > 0
      ) {
        discount = parseFloat(appliedCoupon.discount_amount);
      }
    }
    const total = Math.max(0, subtotal - discount);
    return {
      subtotal: formatPriceValue(subtotal),
      discount: formatPriceValue(discount),
      total: formatPriceValue(total),
    };
  }, [medicationProducts, selectedPlan, memberPrice, appliedCoupon]);

  const getPricePerDay = useCallback(() => {
    const product = getProductByPlanFromList(medicationProducts, selectedPlan);
    if (!product) return "0.00";
    const months =
      selectedPlan === "monthly"
        ? 1
        : selectedPlan === "3-month"
          ? 3
          : selectedPlan === "6-month"
            ? 6
            : 12;
    return (parseFloat(product.price) / months / 30).toFixed(2);
  }, [medicationProducts, selectedPlan]);

  const getTotalSavingsDisplay = useCallback(
    (planType: string) => Math.max(0, Math.round(calculateSavings(planType))),
    [calculateSavings],
  );

  const getPlanShippingInterval = useCallback((planType: string) => {
    switch (planType) {
      case "monthly":
        return "1-month supply delivered monthly";
      case "3-month":
        return "3-month supply delivered every 3 months";
      case "6-month":
        return "Two 3-month shipments (90 days apart)";
      case "12-month":
        return "Four 3-month shipments (every 90 days)";
      default:
        return "";
    }
  }, []);

  useEffect(() => {
    if (medicationProducts.length > 0 && selectedPlan) {
      const p = getProductByPlanFromList(medicationProducts, selectedPlan);
      if (p) setSelectedProductId(p.product_id);
    }
  }, [medicationProducts, selectedPlan]);

  const checkMemberPrice = useCallback(
    async (userEmail: string) => {
      if (
        selectedPlan !== "monthly" ||
        !selectedProductId ||
        (medicationType !== "semaglutide" && medicationType !== "tirzepatide")
      ) {
        return;
      }
      if (!validateEmail(userEmail)) return;
      setCheckingMemberPrice(true);
      try {
        const response = await axios.post(
          "https://panel.whitelabelmd.com/nextvial/api/member_view",
          { email: userEmail, product_id: selectedProductId },
        );
        if (response.data.status === 1 && response.data.m_price) {
          setMemberPrice(response.data.m_price);
        } else {
          setMemberPrice(null);
        }
      } catch {
        setMemberPrice(null);
      } finally {
        setCheckingMemberPrice(false);
      }
    },
    [selectedPlan, selectedProductId, medicationType, validateEmail],
  );

  useEffect(() => {
    if (
      email.trim() &&
      validateEmail(email) &&
      selectedProductId &&
      selectedPlan === "monthly"
    ) {
      const t = setTimeout(() => {
        void checkMemberPrice(email);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [selectedProductId, selectedPlan, email, validateEmail, checkMemberPrice]);

  const checkCouponCode = useCallback(async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code");
      return;
    }
    if (!selectedProductId) {
      setCouponError("Please select a plan first");
      return;
    }
    setCheckingCoupon(true);
    setCouponError("");
    try {
      const product = getProductByPlanFromList(medicationProducts, selectedPlan);
      if (!product) throw new Error("Product not found");
      const response = await axios.post(
        "https://panel.whitelabelmd.com/wlmdbackend/api/check_coupons_v3",
        {
          site_id: 331,
          promo_codes: couponCode.trim(),
          product_id: product.product_id,
          email: email,
        },
      );
      if (response.data.status === 1) {
        setAppliedCoupon(response.data);
        toast({
          title: "Coupon Applied!",
          description: "Your coupon has been successfully applied.",
        });
      } else {
        setCouponError(response.data.message || "Invalid coupon code");
        setAppliedCoupon(null);
      }
    } catch {
      setCouponError("Failed to apply coupon. Please try again.");
      setAppliedCoupon(null);
    } finally {
      setCheckingCoupon(false);
    }
  }, [
    couponCode,
    selectedProductId,
    medicationProducts,
    selectedPlan,
    email,
    toast,
  ]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setCouponError("");
    toast({
      title: "Coupon Removed",
      description: "The coupon has been removed from your order.",
    });
  }, [toast]);

  const validateContactForm = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (phone.replace(/\D/g, "").length !== 10)
      newErrors.phone = "Phone number must be exactly 10 digits";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(email))
      newErrors.email = "Please enter a valid email address";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [firstName, lastName, phone, email, validateEmail]);

  const validateShippingForm = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!addressLine1.trim())
      newErrors.addressLine1 = "Street address is required";
    if (!city.trim()) newErrors.city = "City is required";
    if (!state) newErrors.state = "State is required";
    if (!zipCode.trim()) newErrors.zipCode = "ZIP code is required";
    else if (zipCode.length !== 5)
      newErrors.zipCode = "ZIP code must be 5 digits";
    if (differentBilling) {
      if (!billingAddressLine1.trim())
        newErrors.billingAddressLine1 = "Billing street address is required";
      if (!billingCity.trim()) newErrors.billingCity = "Billing city is required";
      if (!billingState) newErrors.billingState = "Billing state is required";
      if (!billingZipCode.trim())
        newErrors.billingZipCode = "Billing ZIP code is required";
      else if (billingZipCode.length !== 5)
        newErrors.billingZipCode = "Billing ZIP code must be 5 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [
    addressLine1,
    city,
    state,
    zipCode,
    differentBilling,
    billingAddressLine1,
    billingCity,
    billingState,
    billingZipCode,
  ]);

  const validateCardForm = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!cardNumber.trim()) newErrors.cardNumber = "Card number is required";
    else if (cardNumber.replace(/\s/g, "").length < 13)
      newErrors.cardNumber = "Please enter a valid card number";
    if (!expiry.trim()) newErrors.expiry = "Expiry date is required";
    else if (expiry.length < 5)
      newErrors.expiry = "Please enter a valid expiry date (MM/YY)";
    if (!cvc.trim()) newErrors.cvc = "CVV is required";
    else if (cvc.length < 3) newErrors.cvc = "CVV must be at least 3 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [cardNumber, expiry, cvc]);

  const validateOrderBeforePayment = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (phone.replace(/\D/g, "").length !== 10)
      newErrors.phone = "Phone number must be exactly 10 digits";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(email))
      newErrors.email = "Please enter a valid email address";
    if (!addressLine1.trim())
      newErrors.addressLine1 = "Street address is required";
    if (!city.trim()) newErrors.city = "City is required";
    if (!state) newErrors.state = "State is required";
    if (!zipCode.trim()) newErrors.zipCode = "ZIP code is required";
    else if (zipCode.length !== 5)
      newErrors.zipCode = "ZIP code must be 5 digits";
    if (differentBilling) {
      if (!billingAddressLine1.trim())
        newErrors.billingAddressLine1 = "Billing street address is required";
      if (!billingCity.trim()) newErrors.billingCity = "Billing city is required";
      if (!billingState) newErrors.billingState = "Billing state is required";
      if (!billingZipCode.trim())
        newErrors.billingZipCode = "Billing ZIP code is required";
      else if (billingZipCode.length !== 5)
        newErrors.billingZipCode = "Billing ZIP code must be 5 digits";
    }
    if (!cardNumber.trim()) newErrors.cardNumber = "Card number is required";
    else if (cardNumber.replace(/\s/g, "").length < 13)
      newErrors.cardNumber = "Please enter a valid card number";
    if (!expiry.trim()) newErrors.expiry = "Expiry date is required";
    else if (expiry.length < 5)
      newErrors.expiry = "Please enter a valid expiry date (MM/YY)";
    if (!cvc.trim()) newErrors.cvc = "CVV is required";
    else if (cvc.length < 3) newErrors.cvc = "CVV must be at least 3 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [
    firstName,
    lastName,
    phone,
    email,
    addressLine1,
    city,
    state,
    zipCode,
    differentBilling,
    billingAddressLine1,
    billingCity,
    billingState,
    billingZipCode,
    cardNumber,
    expiry,
    cvc,
    validateEmail,
  ]);

  const trackPurchase = (
    orderId: string | number,
    value: number,
    currency: string,
    items: Array<{
      item_id: string | number;
      item_name: string;
      price: number;
      quantity: number;
    }>,
  ) => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "purchase",
        ecommerce: {
          transaction_id: String(orderId),
          value,
          currency,
          items,
        },
      });
    }
  };

  const submitOrder = useCallback(
    async (planOverride?: string) => {
      setIsSubmitting(true);
      const planType = planOverride || selectedPlan;
      try {
        const product = getProductByPlanFromList(medicationProducts, planType);
        if (!product) throw new Error("Please select a product first");

        const cardNo = cardNumber.replace(/\s/g, "");
        let cardType = "visa";
        if (cardNo.startsWith("4")) cardType = "visa";
        else if (cardNo.startsWith("5")) cardType = "mastercard";
        else if (cardNo.startsWith("3")) cardType = "amex";

        const [exMonth, exYear] = expiry.split("/");

        let subtotal =
          memberPrice && planType === "monthly"
            ? parseFloat(memberPrice)
            : parseFloat(product.price);
        let discount = 0;
        if (appliedCoupon) {
          if (
            appliedCoupon.discount_percent &&
            parseFloat(appliedCoupon.discount_percent) > 0
          ) {
            discount =
              (subtotal * parseFloat(appliedCoupon.discount_percent)) / 100;
          } else if (
            appliedCoupon.discount_amount &&
            parseFloat(appliedCoupon.discount_amount) > 0
          ) {
            discount = parseFloat(appliedCoupon.discount_amount);
          }
        }
        const finalPrice = Math.max(0, subtotal - discount);
        const originalPrice = parseFloat(product.price);

        const orderData: Record<string, unknown> = {
          billingSameAsShipping: differentBilling ? "NO" : "YES",
          email,
          first_name: firstName,
          last_name: lastName,
          phone: phone.replace(/\D/g, ""),
          address: addressLine1,
          city_name: city,
          state_name: state,
          zip_code: zipCode,
          card_type: cardType,
          card_no: cardNo,
          ex_month: exMonth,
          ex_year: exYear,
          cvv_no: cvc,
          card_holder_name: cardHolderName || `${firstName} ${lastName}`,
          start_url: window.location.origin + "/?id=" + product.product_id,
          contact_details_id: "undefined",
          promo_codes: appliedCoupon ? couponCode : null,
          campaign_id: null,
          product_id: [product.product_id],
          "product_price[]": [finalPrice],
          "original_price[]": [originalPrice],
          "gateway_id[]": [1],
          "billing_model_id[]": [3],
          "promoCodes[]": [appliedCoupon ? couponCode : 0],
        };
        if (addressLine2) orderData.address2 = addressLine2;
        if (differentBilling) {
          orderData.billing_address = billingAddressLine1;
          if (billingAddressLine2)
            orderData.billing_address2 = billingAddressLine2;
          orderData.billing_city_name = billingCity;
          orderData.billing_state_name = billingState;
          orderData.billing_zip_code = billingZipCode;
        }

        const response = await axios.post(
          "https://panel.whitelabelmd.com/nextvial/api/createOrder_test",
          orderData,
          { headers: { "Content-Type": "application/json" } },
        );

        const responseData = Array.isArray(response.data)
          ? response.data[0]
          : response.data;

        if (responseData && responseData.status === 1) {
          const orderId = responseData.order_id;
          trackPurchase(orderId, finalPrice, "USD", [
            {
              item_id: product.product_id,
              item_name: product.product_name || "Product",
              price: finalPrice,
              quantity: 1,
            },
          ]);
          sessionStorage.removeItem(STORAGE_KEY);
          toast({
            title: "Payment Successful!",
            description: "Your order has been confirmed.",
          });
          navigate("/thank-you", {
            state: {
              email,
              orderId,
              amount: finalPrice,
              productId: product.product_id,
              productName: product.product_name || "Product",
            },
          });
        } else {
          throw new Error(responseData?.message || "Payment processing failed");
        }
      } catch (error) {
        console.error("Payment error:", error);
        toast({
          title: "Payment Failed",
          description:
            error instanceof Error
              ? error.message
              : "There was an error processing your payment. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      selectedPlan,
      medicationProducts,
      cardNumber,
      expiry,
      cvc,
      memberPrice,
      appliedCoupon,
      couponCode,
      differentBilling,
      email,
      firstName,
      lastName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      zipCode,
      cardHolderName,
      billingAddressLine1,
      billingAddressLine2,
      billingCity,
      billingState,
      billingZipCode,
      navigate,
      toast,
    ],
  );

  const value = useMemo(
    () => ({
      isHydrated,
      hydrateFromQuestionnaire,
      tryRestoreFromStorage,
      medicationType,
      setMedicationType,
      semaglutideProducts,
      tirzepatideProducts,
      medicationProducts,
      loadingProducts,
      selectedPlan,
      setSelectedPlan,
      firstName,
      setFirstName,
      lastName,
      setLastName,
      phone,
      setPhone,
      email,
      setEmail,
      state,
      setState,
      cardNumber,
      setCardNumber,
      expiry,
      setExpiry,
      cvc,
      setCvc,
      addressLine1,
      setAddressLine1,
      addressLine2,
      setAddressLine2,
      city,
      setCity,
      zipCode,
      setZipCode,
      differentBilling,
      setDifferentBilling,
      billingAddressLine1,
      setBillingAddressLine1,
      billingAddressLine2,
      setBillingAddressLine2,
      billingCity,
      setBillingCity,
      billingState,
      setBillingState,
      billingZipCode,
      setBillingZipCode,
      cardHolderName,
      setCardHolderName,
      selectedProductId,
      setSelectedProductId,
      memberPrice,
      setMemberPrice,
      couponCode,
      setCouponCode,
      appliedCoupon,
      setAppliedCoupon,
      checkingCoupon,
      couponError,
      setCouponError,
      isSubmitting,
      errors,
      setErrors,
      isEmailValid,
      setIsEmailValid,
      checkingMemberPrice,
      getProductByPlan,
      calculateSavings,
      calculateDiscountedPrice,
      calculateFinalPrice,
      getPricePerDay,
      getTotalSavingsDisplay,
      getPlanShippingInterval,
      productDisplayName,
      fetchSemaglutideProducts,
      fetchTirzepatideProducts,
      checkCouponCode,
      removeCoupon,
      validateEmail,
      validateContactForm,
      validateShippingForm,
      validateCardForm,
      validateOrderBeforePayment,
      checkMemberPrice,
      submitOrder,
      couponAutoAppliedRef,
    }),
    [
      isHydrated,
      hydrateFromQuestionnaire,
      tryRestoreFromStorage,
      medicationType,
      setMedicationType,
      semaglutideProducts,
      tirzepatideProducts,
      medicationProducts,
      loadingProducts,
      selectedPlan,
      firstName,
      lastName,
      phone,
      email,
      state,
      cardNumber,
      expiry,
      cvc,
      addressLine1,
      addressLine2,
      city,
      zipCode,
      differentBilling,
      billingAddressLine1,
      billingAddressLine2,
      billingCity,
      billingState,
      billingZipCode,
      cardHolderName,
      selectedProductId,
      memberPrice,
      couponCode,
      appliedCoupon,
      checkingCoupon,
      couponError,
      isSubmitting,
      errors,
      isEmailValid,
      checkingMemberPrice,
      getProductByPlan,
      calculateSavings,
      calculateDiscountedPrice,
      calculateFinalPrice,
      getPricePerDay,
      getTotalSavingsDisplay,
      getPlanShippingInterval,
      productDisplayName,
      fetchSemaglutideProducts,
      fetchTirzepatideProducts,
      checkCouponCode,
      removeCoupon,
      validateEmail,
      validateContactForm,
      validateShippingForm,
      validateCardForm,
      validateOrderBeforePayment,
      checkMemberPrice,
      submitOrder,
    ],
  );

  return (
    <CheckoutFlowContext.Provider value={value}>
      {children}
    </CheckoutFlowContext.Provider>
  );
}

export function useCheckoutFlow() {
  const ctx = useContext(CheckoutFlowContext);
  if (!ctx) {
    throw new Error("useCheckoutFlow must be used within CheckoutFlowProvider");
  }
  return ctx;
}
