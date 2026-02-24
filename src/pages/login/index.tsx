"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useContext, useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import { useNavigate } from "react-router";
import { AuthorisationContext } from "@/pages/layout";

const formSchema = z.object({
  username: z.string().nonempty({
    message: "Username required!",
  }),
  password: z.string().nonempty({
    message: "Password required!",
  }),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { setIsAuthorised } = useContext(AuthorisationContext);
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    const { username, password } = data;
    const ADMIN_USER = import.meta.env.VITE_ADMIN_USER;
    const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;
    if (!ADMIN_USER || !ADMIN_PASSWORD) {
      toast.error("MISSING .env VALUES", {
        description: (
          <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        richColors: true,
      });
    } else if (username == ADMIN_USER && password == ADMIN_PASSWORD) {
      setIsAuthorised(true);
      navigate("/dashboard");
    } else {
      toast.error("INVALID username OR password", {
        description: (
          <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        richColors: true,
      });
    }
  }

  return (
    <>
      <section>
        <div className="flex flex-col lg:flex-row justify-center items-center gap-2">
          <div className="flex flex-col w-full lg:flex-1/2 justify-center items-center gap-2 px-8 py-10">
            <div
              className="w-4/5 aspect-square rounded-full bg-highlight relative z-0 bg-center bg-contain border-2"
              style={{
                backgroundImage: `url("design 8.png")`,
              }}
            >
              <img src="logo.png" className="w-1/3 aspect-square" />
            </div>
          </div>
          <div className="flex flex-col w-full lg:flex-1/2 justify-center items-start gap-2">
            <h2 className="text-4xl font-extrabold  stroke-hero-bg stroke-2">
              Login
            </h2>
            <p className="text-xs max-w-xl">
              Jotish is a new-age online astrology consultation platform that
              offers honest, accurate and private advice to its clients. We use
              deep-tech such as Machine learning, Generative AI, Customised
              LLMs, etc to ensure high quality and extremely secure medium of
              consultations
            </p>
            <form
              id="form-rhf-demo"
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full"
            >
              <FieldGroup>
                <Controller
                  name="username"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-title"
                        className="font-semibold"
                      >
                        Username
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-title"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter username"
                        className="rounded-none bg-input"
                      />
                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs"
                        />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-password"
                        className="font-semibold"
                      >
                        Password
                      </FieldLabel>
                      <div className="relative">
                        <Input
                          {...field}
                          id="form-rhf-demo-password"
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter password"
                          type={
                            showPassword && field.value.length
                              ? "text"
                              : "password"
                          }
                          className="rounded-none bg-input"
                        />
                        <Button
                          variant={"outline"}
                          className="absolute z-10 h-full aspect-square right-0 rounded-none shadow-none bg-hero-bg hover:bg-hero-bg!"
                          type="button"
                          onMouseEnter={() => {
                            setShowPassword(true);
                          }}
                          onMouseLeave={() => {
                            setShowPassword(false);
                          }}
                        >
                          {showPassword && field.value.length ? (
                            <Eye />
                          ) : (
                            <EyeClosed />
                          )}
                        </Button>
                      </div>

                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs"
                        />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
            <Field orientation="horizontal" className="">
              <Button
                type="submit"
                form="form-rhf-demo"
                className="rounded-none text-xs font-semibold"
              >
                Submit
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => form.reset()}
                className="rounded-none text-xs font-semibold"
              >
                Clear
              </Button>
            </Field>
          </div>
        </div>
      </section>
    </>
  );
}
