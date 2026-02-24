import Footer from "@/components/footer";
import Header from "@/components/header";
import { Outlet } from "react-router";
import { Toaster } from "@/components/ui/sonner";
import { createContext, useState } from "react";

export const AuthorisationContext = createContext<{
  isAuthorised: boolean;
  setIsAuthorised: React.Dispatch<React.SetStateAction<boolean>>;
}>({ isAuthorised: false, setIsAuthorised: () => {} });

export default function Layout() {
  const [isAuthorised, setIsAuthorised] = useState(false);
  return (
    <>
      <AuthorisationContext.Provider value={{ isAuthorised, setIsAuthorised }}>
        <Header />
        <main className="px-8 lg:px-32 py-20 bg-bg-primary hind-mysuru">
          <Outlet />
        </main>
        <Footer />
        <Toaster />
      </AuthorisationContext.Provider>
    </>
  );
}
