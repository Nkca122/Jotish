import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera } from "lucide-react";
import { useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import { useRef, useEffect, useState } from "react";
import { toPng } from "html-to-image";

export default function Details() {
  const { state } = useLocation();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  const cardRef = useRef(null);
  if (!state || !apiKey) return <NotFound />;

  const name = state?.details?.[0];
  const occupation = state?.details?.[1];
  const location = state?.details?.[2];
  const code = state?.details?.[3];
  const date = state?.details?.[4];
  const salary = state?.details?.[5];

  const [mapBase64, setMapBase64] = useState<string | null>(null);
  useEffect(() => {
    const fetchMap = async () => {
      if (!location || !apiKey) return;

      const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(
        location,
      )}&zoom=13&size=300x400&key=${apiKey}`;

      try {
        const response = await fetch(mapUrl);
        const blob = await response.blob();

        const reader = new FileReader();
        reader.onloadend = () => {
          setMapBase64(reader.result as string);
        };

        reader.readAsDataURL(blob);
      } catch (error) {
        console.error("Map fetch failed:", error);
      }
    };

    fetchMap();
  }, [location, apiKey]);

  return (
    <section className="min-h-[calc(100vh-10rem)] flex justify-center items-center">
      <Card className="max-w-100" ref={cardRef}>
        <CardHeader>
          <div className="flex justify-between items-center w-full">
            <CardTitle>{name}</CardTitle>
            <Button
              onClick={async () => {
                if (cardRef.current) {
                  const element = cardRef.current;
                  toPng(element || document.createElement("div"), {
                    cacheBust: true,
                    skipFonts: true,
                    width: 350,
                    height: 800,
                  })
                    .then((dataUrl) => {
                      const link = document.createElement("a");
                      link.target = "main"
                      link.href = dataUrl;
                      link.click();
                    })
                    .catch((err) => {
                      console.log(err);
                    });
                }
              }}
            >
              <Camera />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription>{occupation}</CardDescription>
          <p className="text-xs">Located</p>
          <p className="font-semibold">Extension Code : {code}</p>
          <p className="font-semibold">Start Date : {date}</p>
          <p className="font-semibold">Salary : {salary}</p>
          {mapBase64 && (
            <img src={mapBase64} alt="Map" width="300" height="400" />
          )}
        </CardContent>
      </Card>
    </section>
  );
}
