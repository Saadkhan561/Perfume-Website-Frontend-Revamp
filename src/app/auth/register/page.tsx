import { Suspense } from "react";
import RegisterView from "./_views/register-view";

export default function RegisterPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisterView />;
    </Suspense>
  );
}
