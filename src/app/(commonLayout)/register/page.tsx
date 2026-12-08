/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, ChangeEvent } from "react";
import { Button } from "@nextui-org/react";
import { FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImagePlus } from "lucide-react";

import HookForm from "@/app/components/Form/HookForm";
import FXInput from "@/app/components/Form/HookInput";
import { useUserRegister } from "@/hook/auth.hook";
import { registerValidationSchema } from "@/schema/loginValidationSchema";
import GoogleLoginBtn from "../components/page/shared/GoogleLoginBtn";
import AuthShell from "../components/page/shared/AuthShell";

const RegisterPage = () => {
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { mutate: userRegister, isPending, isSuccess } = useUserRegister();
  const router = useRouter();

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFiles([file]);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: FieldValues) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);
    if (imageFiles.length > 0) {
      formData.append("profileImage", imageFiles[0]);
    }
    userRegister(formData);
  };

  if (isSuccess) {
    return router.push("/");
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join thousands of pet lovers sharing tips and stories."
      image="https://i.ibb.co.com/j3xPSzM/dog.webp"
      quote="“Sharing my cat’s recovery story connected me with people going through the same thing.”"
    >
      <HookForm onSubmit={onSubmit} resolver={zodResolver(registerValidationSchema)}>
        <div className="space-y-4">
          <FXInput label="Name" name="name" type="text" />
          <FXInput label="Email" name="email" type="email" />
          <FXInput label="Password" name="password" type="password" />

          <label
            htmlFor="image"
            className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-default-200 p-4 transition-colors hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/5"
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Profile preview" className="h-14 w-14 rounded-full object-cover" />
            ) : (
              <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                <ImagePlus size={22} />
              </span>
            )}
            <span>
              <span className="block font-bold">{imagePreview ? "Change photo" : "Upload a profile photo"}</span>
              <span className="text-sm text-muted-foreground">PNG or JPG, optional</span>
            </span>
          </label>
          <input className="hidden" id="image" type="file" onChange={handleImageChange} accept="image/*" />

          <Button
            color="primary"
            size="lg"
            radius="full"
            type="submit"
            isLoading={isPending}
            className="w-full font-bold shadow-glow"
          >
            Create account
          </Button>
        </div>
      </HookForm>

      <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>

      <div className="flex justify-center">
        <GoogleLoginBtn />
      </div>

      <p className="mt-8 text-center text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand-600 hover:underline dark:text-brand-300">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
};

export default RegisterPage;
