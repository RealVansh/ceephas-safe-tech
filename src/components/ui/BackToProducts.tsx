"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackToProducts() {
  const router = useRouter();

  const handleBack = () => {
    try {
      sessionStorage.setItem("restore_products_scroll", "true");
    } catch {
      // The provider can still restore its in-memory position.
    }

    router.push("/products", { scroll: false });
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-accent transition-colors group cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      Back to Products
    </button>
  );
}
