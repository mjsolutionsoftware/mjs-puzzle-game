// components/layout/RootLayout.tsx

import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface RootLayoutProps {
  children: React.ReactNode;
  className?: string;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

export function RootLayout({ children, className, hideHeader = false, hideFooter = false }: RootLayoutProps) {
  return (
    <div
      className={cn(
        "w-[1080px] h-[1920px] text-white flex flex-col items-center relative overflow-hidden",
        className
      )}
    >
      {/* Header */}
      {!hideHeader && <Header className="relative" />}

      <main className="w-full h-full flex flex-col items-center justify-center relative z-10">
        {children}
      </main>

      {/* Footer */}
      {!hideFooter && <Footer className="relative" />}
    </div>
  );
}
