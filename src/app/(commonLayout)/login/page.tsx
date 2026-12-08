"use client";

import { Button, Input } from "@nextui-org/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck, User } from "lucide-react";

import GoogleLoginBtn from "../components/page/shared/GoogleLoginBtn";
import AuthShell from "../components/page/shared/AuthShell";
import { useUserLogin } from "@/hook/auth.hook";
import { useUser } from "@/context/uAuthContext";

const LoginPage = () => {
  const router = useRouter();
  const { mutate: userLogin, isPending, isSuccess } = useUserLogin();
  const { setIsLoading: isloading, user } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    userLogin({ email, password });
    isloading(true);
  };

  const setDefaultCredentials = (role: "user" | "admin") => {
    setEmail(role === "user" ? "user_1@gmail.com" : "admin@gmail.com");
    setPassword("123456");
  };

  useEffect(() => {
    if (!isPending && isSuccess && user) {
      router.push("/newsfeed");
    }
  });

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to catch up on the latest tips and tails."
      image="https://i.ibb.co.com/5LjWxyX/Untitled-design.png"
      quote="“I learned more about caring for my rescue pup here than anywhere else.”"
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-8 pt-2">
        <Input
          id="email"
          label="Email"
          labelPlacement="outside"
          placeholder="you@example.com"
          type="email"
          variant="bordered"
          size="lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          isRequired
        />
        <Input
          id="password"
          label="Password"
          labelPlacement="outside"
          placeholder="Your password"
          type={showPassword ? "text" : "password"}
          variant="bordered"
          size="lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          isRequired
          endContent={
            <button
              type="button"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword((v) => !v)}
              className="text-default-400 hover:text-default-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
        <div className="-mt-5 flex justify-end">
          <Link href="/forget-password" className="text-sm font-bold text-brand-600 hover:underline dark:text-brand-300">
            Forgot password?
          </Link>
        </div>
        <Button
          type="submit"
          color="primary"
          size="lg"
          radius="full"
          isLoading={isPending}
          className="w-full font-bold shadow-glow"
        >
          Log in
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>

      <div className="flex justify-center">
        <GoogleLoginBtn />
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-4 dark:border-brand-500/30 dark:bg-brand-500/5">
        <p className="mb-3 text-sm font-bold text-brand-800 dark:text-brand-200">Try a demo account</p>
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => setDefaultCredentials("user")}
            variant="flat"
            radius="full"
            startContent={<User size={16} />}
            className="bg-white font-bold text-ink dark:bg-white/10 dark:text-white"
          >
            User
          </Button>
          <Button
            onClick={() => setDefaultCredentials("admin")}
            variant="flat"
            radius="full"
            startContent={<ShieldCheck size={16} />}
            className="bg-ink font-bold text-white dark:bg-white dark:text-ink"
          >
            Admin
          </Button>
        </div>
      </div>

      <p className="mt-8 text-center text-muted-foreground">
        Don&rsquo;t have an account?{" "}
        <Link href="/register" className="font-bold text-brand-600 hover:underline dark:text-brand-300">
          Sign up free
        </Link>
      </p>
    </AuthShell>
  );
};

export default LoginPage;
