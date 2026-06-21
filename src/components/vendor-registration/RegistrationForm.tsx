"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StepProgress } from "./StepProgress";
import { BusinessInfoStep } from "./BusinessInfoStep";
import { StoreDetailsStep } from "./StoreDetailsStep";
import { DocumentsStep } from "./DocumentsStep";
import { ContactStep } from "./ContactStep";
import { CategoriesStep } from "./CategoriesStep";
import { SuccessStep } from "./SuccessStep";
import { registrationSchema } from "../../lib/schema";

const STEP_FIELDS: Record<number, string[]> = {
  1: ["businessName", "city", "phone", "email"],
  2: ["storeName"],
  3: ["tradeLicense"],
  4: ["fullName"],
  5: ["categories"],
};

export const RegistrationForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const methods = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: { categories: [], tradeLicense: null },
  });
  const { trigger, handleSubmit } = methods;

  const handleNext = async () => {
    const isValid = await trigger(STEP_FIELDS[step] as any);
    if (isValid) setStep((s) => s + 1);
  };

  const onSubmit = () => setStep(6);

  const renderStep = () => {
    switch (step) {
      case 1: return <BusinessInfoStep />;
      case 2: return <StoreDetailsStep />;
      case 3: return <DocumentsStep />;
      case 4: return <ContactStep />;
      case 5: return <CategoriesStep />;
      default: return <SuccessStep />;
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center select-none">
        {step <= 5 && <StepProgress currentStep={step} />}

        {/* Form Container Card */}
        <div className="w-full max-w-3xl rounded-[28px] bg-[#280b11] border border-[#EF524626] shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6 sm:p-12 mb-12">
          <form onSubmit={step === 5 ? handleSubmit(onSubmit) : (e) => e.preventDefault()}>
            {renderStep()}

            {step <= 5 && (
              <div className="mt-8 pt-8 border-t border-[#3E1119]/60 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  disabled={step === 1}
                  className="px-5 py-2.5 rounded-full border border-[#EF524626] bg-[#33171d] text-xs font-semibold text-[#FFE9E8]/60 hover:text-white hover:border-[#FF7A75]/35 hover:bg-[#1C060B]/80 disabled:opacity-20 disabled:pointer-events-none flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                >
                  <ChevronLeft size={14} /> Previous
                </button>
                <span className="text-[11px] text-[#F5E8FF] font-medium">Step {step} of 5</span>
                <button
                  type="button"
                  onClick={step === 5 ? handleSubmit(onSubmit) : handleNext}
                  className="px-6 py-2.5 rounded-full bg-[#6B000C] border border-[#FF7A75]/20 text-xs font-semibold text-white shadow-[0_0_20px_rgba(107,0,12,0.45)] hover:bg-[#850311] hover:border-[#FF7A75]/35 hover:shadow-[0_0_25px_rgba(133,3,17,0.6)] flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                >
                  {step === 5 ? "Submit Application" : <>Continue <ChevronRight size={14} /></>}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </FormProvider>
  );
};
export default RegistrationForm;
