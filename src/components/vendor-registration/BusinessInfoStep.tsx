"use client";

import React from "react";
import { useFormContext } from "react-hook-form";
import { FormField } from "../ui/FormField";
import { FormTitle } from "../ui/FormTitle";
import { Input } from "../ui/Input";

export const BusinessInfoStep: React.FC = () => {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="flex flex-col gap-6">
      <FormTitle>Business Information</FormTitle>

      {/* Business Name Field */}
      <FormField label="Business Name" required error={errors.businessName?.message as string}>
        <Input
          type="text"
          placeholder="e.g. Bloom & Petals LLC"
          hasError={!!errors.businessName}
          {...register("businessName")}
        />
      </FormField>

      {/* City and Phone fields side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="City" required error={errors.city?.message as string}>
          <Input
            type="text"
            placeholder="Dubai, Abu Dhabi..."
            hasError={!!errors.city}
            {...register("city")}
          />
        </FormField>

        <FormField label="Phone Number" required error={errors.phone?.message as string}>
          <Input
            type="tel"
            placeholder="+971 50 000 0000"
            hasError={!!errors.phone}
            {...register("phone")}
          />
        </FormField>
      </div>

      {/* Business Email Field */}
      <FormField label="Business Email" required error={errors.email?.message as string}>
        <Input
          type="email"
          placeholder="hello@yourbrand.ae"
          hasError={!!errors.email}
          {...register("email")}
        />
      </FormField>
    </div>
  );
};
export default BusinessInfoStep;
