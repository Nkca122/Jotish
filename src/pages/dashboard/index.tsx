"use client";
import { Link } from "react-router";
import { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExternalLink } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [data, setData] = useState<string[][] | undefined>(undefined);
  const [state, setState] = useState({
    loading: false,
    initialised: false,
  });
  useEffect(() => {
    const getData = async () => {
      if (!import.meta.env.VITE_BACKEND_URL) return;

      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "test",
          password: "123456",
        }),
      });

      const data = await response.json();
      return data?.TABLE_DATA?.data;
    };
    setState((curr) => {
      return {
        ...curr,
        loading: true,
      };
    });
    getData()
      .then((res) => {
        console.log(res);
        setData(res);
      })
      .finally(() => {
        setState({
          initialised: true,
          loading: false,
        });
      });
  }, []);

  return (
    <>
      <section className="min-h-[calc(100vh-10rem)]">
        <h1 className="mb-2 text-4xl font-extrabold">Employee Data</h1>
        <div className="flex flex-col justify-center items-center min-h-[calc(100vh-10rem)] max-h-full">
          {!data && state?.loading && !state.initialised && (
            <Spinner className="size-9" />
          )}
          {!data && !state?.loading && state.initialised && (
            <h2 className="mb-2 text-4xl font-extrabold text-red-500">
              Data Not Found !!
            </h2>
          )}
          <div className="w-full flex flex-col justify-center items-start gap-2">
            {data && (
              <Button asChild>
                <Link
                  to={"/analysis"}
                  state={{
                    chartData: data.slice(0, 10).map((elem, index) => {
                      return {
                        index,
                        value: Number(elem?.[5].replace(/[^0-9.-]+/g, "")),
                      };
                    }),
                  }}
                >
                  View Analysis
                </Link>
              </Button>
            )}
            {data && (
              <Table className="w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Occupation</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Extension</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Salary</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.map((elem: string[], index: number) => {
                    return (
                      <TableRow key={index}>
                        {elem?.map((cell) => (
                          <TableCell>
                            <Link
                              key={cell}
                              to={"/details"}
                              state={{ details: elem }}
                              className="w-full"
                            >
                              {cell}
                            </Link>
                          </TableCell>
                        ))}
                        <TableCell>
                          <Link to={`/details`} state={{ details: elem }}>
                            <ExternalLink />
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
