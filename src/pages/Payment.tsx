import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { mergeAffiliateIntoSearch } from "@/lib/affiliateTracking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CreditCard, Sparkles, TrendingDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CheckOutHeader from "@/components/CheckOutHeader";
import LowStockBanner from "@/components/LowStockBanner";
import { useCheckoutFlow } from "@/context/CheckoutFlowContext";
import CheckoutFooter from "./questions/checkout-footer";
import tirzepatideImage from "@/assets/img_bottel_1.png";
import semaglutideImage from "@/assets/img_bottel_1.png";
import { formatSavingsUsdDisplay } from "@/lib/checkoutHelpers";

const Payment = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { toast } = useToast();
  const bootOnce = useRef(false);
  const [showSavingsModal, setShowSavingsModal] = useState(false);

  const {
    isHydrated,
    tryRestoreFromStorage,
    medicationType,
    selectedPlan,
    setSelectedPlan,
    cardNumber,
    setCardNumber,
    expiry,
    setExpiry,
    cvc,
    setCvc,
    cardHolderName,
    setCardHolderName,
    errors,
    setErrors,
    isSubmitting,
    calculateFinalPrice,
    getPricePerDay,
    getProductByPlan,
    calculateSavings,
    appliedCoupon,
    calculateDiscountedPrice,
    memberPrice,
    validateOrderBeforePayment,
    submitOrder,
    productDisplayName,
    getPlanShippingInterval,
  } = useCheckoutFlow();

  useEffect(() => {
    if (bootOnce.current) return;
    bootOnce.current = true;
    window.scrollTo(0, 0);
    if (!isHydrated) {
      if (!tryRestoreFromStorage()) {
        navigate(`/questionnaire${mergeAffiliateIntoSearch(search)}`);
      }
    }
  }, [isHydrated, tryRestoreFromStorage, navigate, search]);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(" ") : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const formatPrice = (price: number | string) => {
    const n = typeof price === "string" ? parseFloat(price) : price;
    if (Number.isNaN(n)) return "0";
    return n.toFixed(2).replace(/\.00$/, "").replace(/\.0$/, "");
  };

  const handlePay = async () => {
    if (!validateOrderBeforePayment()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
      return;
    }
    if (selectedPlan === "monthly") {
      setShowSavingsModal(true);
      return;
    }
    await submitOrder();
  };

  const payWithPlanFromModal = async (plan: string) => {
    setShowSavingsModal(false);
    setSelectedPlan(plan);
    await submitOrder(plan);
  };

  if (!isHydrated) return null;

  const productData = {
    name: productDisplayName,
    plans: {
      monthly: { shippingInterval: getPlanShippingInterval("monthly") },
      "3-month": { shippingInterval: getPlanShippingInterval("3-month") },
      "6-month": { shippingInterval: getPlanShippingInterval("6-month") },
      "12-month": { shippingInterval: getPlanShippingInterval("12-month") },
    },
  };

  return (
    <main role="main" id="main-content">
      <div className="min-h-screen w-full bg-white py-1 px-0 md:px-3 lg:px-4">
        <CheckOutHeader />
        <section className="w-full max-w-xl m-auto py-2 px-2 md:px-0 pt-4 pb-0">
          <div className="mx-auto mb-2 md:mb-3">
            <div className="flex items-center justify-between text-xs md:text-sm font-semibold">
              <div className="flex-1 text-center">
                <p className="text-green-700">Approval</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>
              <div className="flex-1 text-center">
                <p className="text-green-700">Shipping</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>
              <div className="flex-1 text-center">
                <p className="text-green-700">Payment</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>
            </div>
          </div>
          <LowStockBanner />
        </section>

        <div className="px-2 md:px-0">
          <Card className="max-w-xl m-auto px-2 p-4 md:pt-4 pb-2 md:pb-3 bg-secondary/50 rounded-sm border-2 border-primary/30 md:px-8">
            <section className="w-full">
              <div className="mx-auto md:px-0">
                <div className="flex flex-wrap md:flex-row items-start gap-3 lg:gap-3">
                  <div className="flex-shrink-0 flex justify-center md:justify-start">
                    <img
                      src={
                        medicationType === "semaglutide"
                          ? semaglutideImage
                          : tirzepatideImage
                      }
                      alt=""
                      className="h-36 w-auto md:h-36 object-contain"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between">
                      <h2 className="flex text-xl md:text-xl font-bold text-slate-900">
                        {productData.name}
                      </h2>
                      <div className="flex-shrink-0 text-right">
                        <p className="text-xl font-bold text-slate-900 leading-none">
                          ${getPricePerDay()}
                          <span className="text-[11px] md:text-xs text-slate-900 mt-1">
                            /day
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[11px] md:text-xs text-slate-500 leading-snug">
                        {
                          productData.plans[
                            selectedPlan as keyof typeof productData.plans
                          ].shippingInterval
                        }
                      </p>
                      <div className="h-px w-full bg-slate-200 my-2 md:my-2" />
                      <div>
                        <div className="w-full flex items-center justify-between text-xs">
                          <span className="capitalize">{selectedPlan} Plan</span>
                          <span className="text-slate-600">
                            ${calculateFinalPrice().subtotal}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span>Discount</span>
                          <span className="font-semibold text-green-700">
                            INCLUDED
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span>Online Clinician Visit</span>
                          <span className="text-slate-500">
                            <span className="line-through mr-1">$49.00</span>
                            <span className="font-semibold text-green-700">
                              INCLUDED
                            </span>
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span>Shipping 1-5 days from approval</span>
                          <span className="text-slate-500">
                            <span className="line-through mr-1">$19.99</span>
                            <span className="font-semibold text-green-700">
                              INCLUDED
                            </span>
                          </span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold">Coupon activated</span>
                            <span className="font-bold text-green-700">
                              {appliedCoupon.discount_percent &&
                                parseFloat(appliedCoupon.discount_percent) >
                                  0 && (
                                  <>-{appliedCoupon.discount_percent}%</>
                                )}
                              {appliedCoupon.discount_amount &&
                                parseFloat(appliedCoupon.discount_amount) >
                                  0 && <>-${appliedCoupon.discount_amount}</>}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="space-y-1">
              <section className="w-full">
                <div className=" text-slate-800 text-sm md:text-sm">
                  <div className="h-px w-full bg-slate-200 my-2 md:my-2" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl md:text-xl font-bold text-slate-900">
                        Total Due
                      </p>
                    </div>
                    <div className="text-right leading-1">
                      <p className="text-xl md:text-xl font-bold text-slate-900">
                        ${calculateFinalPrice().total}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </Card>
        </div>

        <div className="w-full max-w-xl m-auto px-2 md:px-0 pt-4">
          <div className="mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              &nbsp;Payment Details
            </h1>
            <p className="text-sm md:text-base text-slate-900">
              &nbsp;&nbsp;Secure checkout • SSL encrypted
            </p>
          </div>
          <Card className="p-4 md:p-4 border-2 md:border-2 border-y-2 border-x-2 md:border-x-2 border-primary/30 bg-secondary/50 rounded-xl md:rounded-xl">
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="cardHolderName"
                  className="text-lg font-medium mb-2 block"
                >
                  Cardholder Name
                </Label>
                <Input
                  id="cardHolderName"
                  placeholder="John Doe"
                  value={cardHolderName}
                  onChange={(e) => setCardHolderName(e.target.value)}
                  className="h-14 text-lg focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <Label
                  htmlFor="cardNumber"
                  className="text-lg font-medium mb-2 block"
                >
                  Card Number
                </Label>
                <div className="relative">
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => {
                      setCardNumber(formatCardNumber(e.target.value));
                      if (errors.cardNumber)
                        setErrors((p) => ({ ...p, cardNumber: "" }));
                    }}
                    maxLength={19}
                    className={`h-14 text-lg pl-12 focus:ring-2 focus:ring-primary/20 ${
                      errors.cardNumber ? "border-red-500" : ""
                    }`}
                  />
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
                {errors.cardNumber && (
                  <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry" className="text-lg font-medium mb-2 block">
                    Expiry
                  </Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => {
                      setExpiry(formatExpiry(e.target.value));
                      if (errors.expiry) setErrors((p) => ({ ...p, expiry: "" }));
                    }}
                    maxLength={5}
                    className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                      errors.expiry ? "border-red-500" : ""
                    }`}
                  />
                  {errors.expiry && (
                    <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="cvc" className="text-lg font-medium mb-2 block">
                    CVV
                  </Label>
                  <Input
                    id="cvc"
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => {
                      setCvc(e.target.value.replace(/\D/g, ""));
                      if (errors.cvc) setErrors((p) => ({ ...p, cvc: "" }));
                    }}
                    maxLength={4}
                    className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                      errors.cvc ? "border-red-500" : ""
                    }`}
                  />
                  {errors.cvc && (
                    <p className="text-red-500 text-sm mt-1">{errors.cvc}</p>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <div className="pt-4">
            <Button
              variant="checkout"
              type="button"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
              onClick={() => void handlePay()}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none animate-shine bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] bg-[length:200%_100%]"
              />
              {isSubmitting ? "Processing..." : "Complete Secure Checkout"}
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-700 pt-2 md:pt-3">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">
              Secured by 256-bit SSL encryption
            </span>
          </div>

          <p className="text-xs text-slate-700 text-center leading-5 pt-2 px-2">
            <span className="font-semibold underline underline-offset-2">
              Your card will only be charged if a licensed provider approves your
              prescription.
            </span>
            <br />
            By completing checkout, you agree to our{" "}
            <a
              href="/termsofservice"
              className="font-semibold underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
            >
              Terms
            </a>{" "}
            and authorize recurring payments according to your selected plan.
          </p>
        </div>
      </div>

      <Dialog open={showSavingsModal} onOpenChange={setShowSavingsModal}>
        <DialogContent className="max-w-xl w-[95vw] sm:w-full p-0 overflow-hidden border-2 border-primary/20 max-h-[90vh] overflow-y-auto">
          <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-4 sm:p-5 text-center relative overflow-hidden">
            <div className="relative">
              <div className="flex justify-center mb-2 sm:mb-3">
                <div className="bg-gray-100 border border-gray-600/30 p-2 sm:p-3 rounded-full backdrop-blur-sm">
                  <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
              </div>
              <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 px-2">
                Wait! Unlock Huge Savings
              </DialogTitle>
              <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90 px-2">
                Switch to a multi-month plan and save on your weight loss journey
              </p>
            </div>
          </div>
          <div className="p-3 sm:p-4 md:p-5 space-y-2 sm:space-y-3 bg-gradient-to-b from-background to-secondary/30">
                {(["3-month", "6-month", "12-month"] as const).map((plan) => {
                  const product = getProductByPlan(plan);
                  if (!product) return null;
                  const savings = calculateSavings(plan);
                  const discountedPrice = calculateDiscountedPrice(plan);
                  return (
                    <Card
                      key={plan}
                      className="p-3 sm:p-4 border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer hover:shadow-lg bg-white"
                      onClick={() => void payWithPlanFromModal(plan)}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
                        <div className="flex-1 w-full sm:w-auto min-w-0">
                          <h3 className="text-base sm:text-lg font-bold">
                            {plan === "12-month"
                              ? "🏆 12-Month Plan"
                              : plan === "6-month"
                                ? "⚡ 6-Month Plan"
                                : "3-Month Plan"}
                          </h3>
                          <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                            {discountedPrice &&
                            discountedPrice < parseFloat(product.price) ? (
                              <>
                                <span className="line-through text-gray-400 mr-2">
                                  ${formatPrice(product.price)}
                                </span>
                                <span className="text-green-600 font-bold">
                                  ${formatPrice(discountedPrice)} total
                                </span>
                              </>
                            ) : (
                              <>${formatPrice(product.price)} total</>
                            )}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            Save ${formatSavingsUsdDisplay(savings)} vs. monthly
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                          <TrendingDown className="w-4 h-4" />
                          {plan === "12-month"
                            ? "Best Value"
                            : plan === "6-month"
                              ? "Better Value"
                              : "Great Value"}
                        </div>
                      </div>
                    </Card>
                  );
                })}
                <div className="pt-2 space-y-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                    onClick={() => {
                      setShowSavingsModal(false);
                      void submitOrder("monthly");
                    }}
                  >
                    {isSubmitting
                      ? "Processing..."
                      : "No thanks, continue with monthly plan"}
                  </Button>
                </div>
          </div>
        </DialogContent>
      </Dialog>

      <CheckoutFooter />
    </main>
  );
};

export default Payment;
