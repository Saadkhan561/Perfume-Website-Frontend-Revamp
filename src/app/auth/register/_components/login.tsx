"use client";

import InputField from "@/components/form-components/input-field";
import PasswordField from "@/components/form-components/password-field";
import { Button } from "@/components/ui/button";
import { LoginInitialValues } from "@/form-initial-values/auth";
import { useFormik } from "formik";
import { loginSchema } from "../_schema/login-schema";
import { useLogin } from "../_mutations/login.mutation";
import { useRouter } from "next/navigation";

const Login = () => {
  // login mutation
  const { mutate, isPending } = useLogin();

  const router = useRouter();

  const formik = useFormik({
    initialValues: LoginInitialValues,
    validationSchema: loginSchema,
    onSubmit: (values) => {
      mutate(values, {
        onSuccess() {
          formik.resetForm();
          router.push("/");
        },
      });
    },
  });

  return (
    <div className="flex flex-col items-center justify-center w-1/2 sm:w-full pt-10">
      <div className="text-3xl font-semibold register_mini_div:text-2xl">
        Login
      </div>
      <form onSubmit={formik.handleSubmit} className="w-4/5 pt-5 space-y-4">
        <InputField
          label="Email"
          placeholder="Enter your email"
          id="email"
          required
          {...formik.getFieldProps("email")}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email ? formik.errors.email : ""}
        />
        <PasswordField
          label="Password"
          placeholder="Enter your password"
          id="password"
          required
          {...formik.getFieldProps("password")}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password ? formik.errors.password : ""}
        />
        <div className="text-end">
          <Button type="submit" disabled={isPending}>
            Submit
          </Button>
        </div>
      </form>
      <div className="text-sm mt-4">
        <p>
          Don&#39;t have an account?{" "}
          <a className="underline text-blue-500 cursor-pointer" href="register">
            Signup
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
