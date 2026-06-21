import { z } from "zod";

export const registrationSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  city: z.string().min(1, "City is required"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+?[0-9\s-]{8,15}$/, "Invalid phone number format"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  storeName: z.string().min(1, "Store name is required"),
  storeDescription: z.string().optional(),
  storeUrl: z.string().optional(),
  tradeLicense: z
    .any()
    .nullable()
    .refine((val) => val !== null && val !== undefined, "Trade license document is required"),
  fullName: z.string().min(1, "Full name is required"),
  whatsApp: z.string().optional(),
  categories: z.array(z.string()).min(1, "Please select at least one category"),
});

export type RegistrationSchemaType = z.infer<typeof registrationSchema>;
