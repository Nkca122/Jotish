import { useContext, useEffect } from "react";
import { AuthorisationContext } from "@/pages/layout";
import NotFound from "@/pages/not-found";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthorised } = useContext(AuthorisationContext);
  useEffect(() => {
    const handlePageUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handlePageUnload);
    return () => {
      window.removeEventListener("beforeunload", handlePageUnload);
    };
  }, [isAuthorised]);
  
  if (!isAuthorised) return <NotFound />;
  return <>{children}</>;
}
