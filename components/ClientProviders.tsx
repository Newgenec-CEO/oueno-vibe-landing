"use client";

import type { ReactNode } from "react";
import SmoothScroll from "@/components/SmoothScroll";

type ClientProvidersProps = {
  children: ReactNode;
};

export default function ClientProviders({ children }: ClientProvidersProps) {
  return <SmoothScroll>{children}</SmoothScroll>;
}