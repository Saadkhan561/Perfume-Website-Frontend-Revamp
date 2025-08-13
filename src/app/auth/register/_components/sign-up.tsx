import { SignupInitialValues } from "@/form-initial-values/auth";
import { useFormik } from "formik";
import React from "react";
import { signupSchema } from "../_schema/sign-up.schema";
import InputField from "@/components/form-components/input-field";
import PasswordField from "@/components/form-components/password-field";
import PhoneNumberField from "@/components/form-components/ph-no-input";
import { Button } from "@/components/ui/button";
import { useSignup } from "../_mutations/sign-up.mutation";
import { useRouter } from "next/navigation";

const SignUp = () => {
  // signp mutation
  const { mutate, isPending } = useSignup();

  const router = useRouter();

  const formik = useFormik({
    initialValues: SignupInitialValues,
    validationSchema: signupSchema,
    onSubmit: (values) => {
      console.log("Signup values:", values);
      mutate(values, {
        onSuccess() {
          formik.resetForm();
          router.push("/auth/register?login=true");
        },
      });
    },
  });

  return (
    <div className="flex flex-col items-center justify-center w-1/2 md:w-full">
      <div className="text-3xl font-semibold register_mini_div:text-2xl">
        Sign Up
      </div>
      <form onSubmit={formik.handleSubmit} className="space-y-4 w-4/5 pt-5">
        <InputField
          label="First Name"
          placeholder="Enter first name"
          id="first_name"
          required
          {...formik.getFieldProps("first_name")}
          error={formik.touched.first_name && Boolean(formik.errors.first_name)}
          helperText={formik.touched.first_name ? formik.errors.first_name : ""}
        />
        <InputField
          label="Last Name"
          placeholder="Enter last name"
          id="last_name"
          required
          {...formik.getFieldProps("last_name")}
          error={formik.touched.last_name && Boolean(formik.errors.last_name)}
          helperText={formik.touched.last_name ? formik.errors.last_name : ""}
        />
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
        <PhoneNumberField
          label="Phone Number"
          placeholder="Enter your phone number"
          id="phone"
          name="phone"
          required
          // {...formik.getFieldProps("phone")}
          value={formik.values.phone}
          onChange={(value) => formik.setFieldValue("phone", value)}
          error={formik.touched.phone && Boolean(formik.errors.phone)}
          helperText={formik.touched.phone ? formik.errors.phone : ""}
        />
        <div className="text-end">
          <Button type="submit" disabled={isPending}>
            Submit
          </Button>
        </div>
      </form>
      <div className="text-sm mt-4">
        <p>
          Already have an account?{" "}
          <a
            className="underline text-blue-500 cursor-pointer"
            href="register?login=true"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
