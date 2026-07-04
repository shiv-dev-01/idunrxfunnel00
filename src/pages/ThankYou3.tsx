import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
// import { registerPostAffiliateSale } from "@/lib/postAffiliateClient";
import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import logo from "@/assets/nextvial_logo.png";

const ONBOARDING_BASE_URL = "https://nextvial.com/onboarding/";
const ONBOARDING_INTAKE_STORAGE_KEY = "checkout-intake-state";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function monthNumberToFullName(value: string): string {
  const monthIndex = Number.parseInt(value, 10) - 1;
  if (monthIndex < 0 || monthIndex > 11 || Number.isNaN(monthIndex)) {
    return value;
  }

  return MONTH_NAMES[monthIndex];
}

function formatStateForOnboardingQuery(state: string): string {
  return state.trim().toUpperCase();
}

/** Intake fields passed from Payment (nav state) or restored from localStorage after order success. */
type ThankYouOnboardingIntake = {
  state: string;
  firstName: string;
  lastName: string;
  dobMonth: string;
  dobDay: string;
  dobYear: string;
  email: string;
  phone: string;
  sex: string;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  goalWeight: string;
};

type StoredIntakeShape = {
  orderId?: string | number;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  state?: string;
  intakeDobMonth?: string;
  intakeDobDay?: string;
  intakeDobYear?: string;
  sex?: string;
  heightFiFeet?: string;
  heightFiInches?: string;
  weightLbs?: string;
  goalWeight?: string;
};

function readStoredIntake(): StoredIntakeShape | null {
  try {
    const raw = localStorage.getItem(ONBOARDING_INTAKE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredIntakeShape;
  } catch {
    return null;
  }
}

function mergeIntake(
  fromNav: Partial<ThankYouOnboardingIntake> | undefined,
  stored: StoredIntakeShape | null,
): ThankYouOnboardingIntake {
  const s = stored || {};
  return {
    state: fromNav?.state ?? s.state ?? "",
    firstName: fromNav?.firstName ?? s.firstName ?? "",
    lastName: fromNav?.lastName ?? s.lastName ?? "",
    dobMonth: fromNav?.dobMonth ?? s.intakeDobMonth ?? "",
    dobDay: fromNav?.dobDay ?? s.intakeDobDay ?? "",
    dobYear: fromNav?.dobYear ?? s.intakeDobYear ?? "",
    email: fromNav?.email ?? s.email ?? "",
    phone: (fromNav?.phone ?? s.phone ?? "").replace(/\D/g, ""),
    sex: fromNav?.sex ?? s.sex ?? "",
    heightFeet: fromNav?.heightFeet ?? s.heightFiFeet ?? "",
    heightInches: fromNav?.heightInches ?? s.heightFiInches ?? "",
    weightLbs: fromNav?.weightLbs ?? s.weightLbs ?? "",
    goalWeight: fromNav?.goalWeight ?? s.goalWeight ?? "",
  };
}

/** All onboarding query keys; values are URL-encoded via URLSearchParams. */
function buildOnboardingQueryString(
  intake: ThankYouOnboardingIntake,
  orderId?: string | number,
): string {
  const params = new URLSearchParams();

  const usState = formatStateForOnboardingQuery(intake.state);
  const dobMonthRaw = intake.dobMonth.trim();
  const dobMonth =
    /^\d{1,2}$/.test(dobMonthRaw) && dobMonthRaw.length <= 2
      ? monthNumberToFullName(dobMonthRaw)
      : dobMonthRaw;

  const sexNormalized = intake.sex.trim().toLowerCase();

  params.set("usState", usState);
  params.set("fullName[first]", intake.firstName.trim());
  params.set("fullName[last]", intake.lastName.trim());
  params.set("dob[day]", intake.dobDay.trim());
  params.set("dob[month]", dobMonth);
  params.set("dob[year]", intake.dobYear.trim());
  params.set("email", intake.email.trim());
  params.set("phoneNumber", intake.phone.replace(/\D/g, ""));
  params.set("sex", sexNormalized);
  params.set("height_fi_feet", intake.heightFeet.trim());
  params.set("height_fi_inches", intake.heightInches.trim());
  params.set("weight_lbs", intake.weightLbs.trim());
  params.set("goal_weight", intake.goalWeight.trim());

  const id = orderId != null ? String(orderId).trim() : "";
  if (id) params.set("order_id", id);

  return params.toString();
}

const ThankYou3 = () => {
  const location = useLocation();
  const [storedIntake, setStoredIntake] = useState<StoredIntakeShape | null>(
    null,
  );

  useEffect(() => {
    setStoredIntake(readStoredIntake());
  }, []);

  const email =
    (location.state?.email as string | undefined) ||
    storedIntake?.email ||
    "your email";

  const orderIdFromNav = location.state?.orderId as string | number | undefined;
  const orderId =
    orderIdFromNav != null && String(orderIdFromNav).trim() !== ""
      ? orderIdFromNav
      : storedIntake?.orderId;

  const orderSuccessful =
    orderId !== undefined &&
    orderId !== null &&
    String(orderId).trim() !== "";

  const orderAmount = location.state?.amount as number | undefined;
  const currency = (location.state?.currency as string) || "USD";
  const productId = location.state?.productId as string | number | undefined;
  const productNameFromNav = location.state?.productName as string | undefined;

  const questionnaireData = location.state?.questionnaireData as
    | Partial<ThankYouOnboardingIntake>
    | undefined;

  const intake = useMemo(
    () => mergeIntake(questionnaireData, storedIntake),
    [questionnaireData, storedIntake],
  );

  const handleCompleteIntake = () => {
    const qs = buildOnboardingQueryString(intake, orderId);
    window.location.href = `${ONBOARDING_BASE_URL}?${qs}`;
  };

  // useEffect(() => {
  //   if (!orderSuccessful || orderId == null) return;
  //   if (orderAmount == null || Number.isNaN(Number(orderAmount))) return;
  //   registerPostAffiliateSale({
  //     orderId,
  //     totalCost: Number(orderAmount),
  //     productId,
  //     productName: productNameFromNav,
  //     currency,
  //   });
  // }, [
  //   orderSuccessful,
  //   orderId,
  //   orderAmount,
  //   productId,
  //   productNameFromNav,
  //   currency,
  // ]);

  useEffect(() => {
    window.scrollTo(0, 0);

    const w = window as Window & {
      sendInflektionEvent?: (
        eventId: number,
        em: string,
        payload?: Record<string, unknown>,
      ) => void;
      sendInflektionConversion?: (payload: Record<string, unknown>) => void;
    };

    if (w.sendInflektionEvent && email && orderSuccessful) {
      w.sendInflektionEvent(328, email, { transaction_id: String(orderId) });
    }

    if (
      w.sendInflektionConversion &&
      email &&
      orderSuccessful &&
      orderAmount != null &&
      productId != null
    ) {
      w.sendInflektionConversion({
        amount: orderAmount,
        currency,
        order_id: String(orderId),
        email,
        items: [
          {
            ps: String(productId),
            p: orderAmount,
            qty: 1,
          },
        ],
      });
    }
  }, [email, orderId, orderSuccessful, orderAmount, currency, productId]);

  return (
    <div
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden p-2 sm:p-4",
        "bg-gradient-to-b from-[hsl(26_40%_97%)] via-background to-secondary/40",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.18),transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Card
        className={cn(
          "relative z-10 mx-auto w-full max-w-[480px] border-2 border-primary/20 bg-card/95 text-card-foreground shadow-xl backdrop-blur-sm",
          "rounded-2xl p-8 md:px-10 md:py-10",
        )}
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 animate-fade-in px-2 md:mb-8 md:px-0">
            <img
              src={logo}
              alt=""
              className="h-11 object-contain md:h-12"
            />
          </div>

          <div className="mb-4 flex items-start justify-center gap-3 text-left">
            <div
              className={cn(
                "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                "bg-gradient-to-b from-primary to-primary/85 text-primary-foreground shadow-md ring-4 ring-primary/15",
              )}
            >
              <Check className="h-5 w-5 stroke-[3]" aria-hidden />
            </div>
            <h1 className="text-2xl font-black leading-tight text-foreground md:text-[1.5rem]">
              Payment received.
              <br />
              Thanks for your order!
            </h1>
          </div>

          <h2 className="mb-3 text-lg font-bold text-foreground md:text-xl">
            You&apos;re almost there!
          </h2>

          <p className="mb-8 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Now let&apos;s get your medication to you. Complete your intake so
            we can process your prescription.
          </p>

          {orderSuccessful ? (
            <>
              <div
                className={cn(
                  "mb-8 flex w-full gap-3 rounded-lg border border-primary/20 bg-primary/[0.06] p-4 text-left",
                  "shadow-sm",
                )}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/12">
                  <Info className="h-5 w-5 text-primary" aria-hidden />
                </div>
                <p className="text-sm text-foreground">
                  <span className="font-bold text-primary">Important:</span>{" "}
                  Complete your medical intake below so we can send your
                  medication.
                </p>
              </div>

              <Button
                type="button"
                variant="default"
                className={cn(
                  "h-auto w-full rounded-xl border-0 py-5 text-[17px] font-extrabold uppercase tracking-[0.08em] text-primary-foreground",
                  "bg-gradient-to-b from-primary to-primary/80 shadow-[0_8px_32px_-6px_hsl(var(--primary)/0.55)]",
                  "transition-all duration-300 hover:from-primary/92 hover:to-primary/72 hover:shadow-[0_12px_40px_-8px_hsl(var(--primary)/0.45)]",
                )}
                onClick={handleCompleteIntake}
              >
                Complete Your Intake
              </Button>

              <p className="mt-4 text-sm text-muted-foreground">
                Most people finish in under 3 minutes.
              </p>
            </>
          ) : (
            <p className="mb-2 max-w-md text-sm text-muted-foreground">
              If you just completed checkout, open this page from your checkout
              confirmation. Otherwise, check your email for next steps.
            </p>
          )}

          <div className="mt-8 w-full border-t border-border pt-6 text-xs text-muted-foreground">
            Questions?{" "}
            <a
              href="mailto:support@nextvial.com"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              support@nextvial.com
            </a>
            <p className="mt-1">We respond during business hours, M—F.</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ThankYou3;
