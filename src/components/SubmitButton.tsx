"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-2 rounded font-semibold transition-colors ${
        pending 
          ? "bg-gray-400 text-gray-700 cursor-not-allowed" 
          : "bg-accent text-white hover:bg-accent/90"
      }`}
    >
      {pending ? "Entrando..." : "Entrar"}
    </button>
  );
}