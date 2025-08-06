"use server";

import { z } from "zod";
import { Resend } from "resend";
import { personalData } from "@/lib/data";
import ContactFormEmail from "@/components/emails/ContactFormEmail";
import React from "react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
      success: false,
    };
  }

  const { name, email, message } = validatedFields.data;

  if (!process.env.RESEND_API_KEY) {
    console.error("Resend API key is not set.");
    return {
      success: false,
      message: "The email service is not configured. Please contact the site administrator.",
      errors: undefined,
    }
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>',
      to: personalData.contact.email,
      subject: "New message from your portfolio",
      reply_to: email,
      react: React.createElement(ContactFormEmail, { name, email, message }),
    });

    if (error) {
      console.error("Resend error:", error);
      return {
        success: false,
        message: "Something went wrong. Please try again later.",
        errors: undefined,
      };
    }

    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
      errors: undefined,
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
      errors: undefined,
    };
  }
}
