"use client";

import { useFormStatus } from "react-dom";
import SpinnerMini from "./SpinnerMini";

function SubmitButton({ children, pendingLabel }) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
    >
      {pending ? (
        <span className="flex gap-2 items-center">
          {pendingLabel || "Loading"} <SpinnerMini />
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default SubmitButton;
