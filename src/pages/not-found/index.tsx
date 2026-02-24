import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Home } from "lucide-react";
export default function NotFound() {
  return (
    <>
      <section className="h-[calc(100vh-10rem)]">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-2 h-full">
          <div className="flex-1/2 flex justify-center items-center">
            <img src="/404.png" className="w-full" />
          </div>
          <div className="flex-1/2 flex flex-col justify-center items-start px-8">
            <h1 className="text-6xl font-extrabold">
              It looks like, You are LOST!
            </h1>
            <h1 className="text-3xl font-semibold text-hero-bg">
              PAGE NOT FOUND
            </h1>

            <Button variant={"link"} className="rounded-full p-0">
              <Link to={"/"} className="inline-flex gap-2">
                {" "}
                Return to Login <Home />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
