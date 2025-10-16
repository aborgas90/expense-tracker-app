"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [month, setMonth] = useState("09");
  const [year, setYear] = useState("2025");
  const [dataTransaction, setDataTransaction] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `/api/dashboard?month=${month}&year=${year}`
        );

        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [month, year]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/dashboard/last-transaction`);
        const result = await response.json();
        setDataTransaction(result || []);
        setError(error.message);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Avaible Balance</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Total Balance : {data?.data.balance}</p>
          </CardContent>
          <CardFooter className="flex justify-end">
            {/* <Button size="sm">Action</Button> */}
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense</CardTitle>
            <CardDescription>More details here</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Total Expense : {data?.data.expense}</p>
          </CardContent>
          <CardFooter className="flex justify-end">
            {/* <Button size="sm" variant="outline">
              View
            </Button> */}
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Income</CardTitle>
            <CardDescription>Quick overview</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Total Income: {data?.data.income}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Transaction</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            {Array.isArray(dataTransaction?.data) &&
            dataTransaction.data.length > 0 ? (
              dataTransaction.data.map((item) => (
                <div key={item.id}>
                  <h2>{item.category}</h2>
                  <p>{item.amount}</p>
                </div>
              ))
            ) : (
              <p>No transactions found</p>
            )}
            <p>You have 5 new alerts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
