
"use client";

import { useGetUserTransactions } from "@/core/services/queries";
import EmptyTours from "./EmptyTransactions";
import {
  toPersianDateTime,
  toPersianDigits,
  toPersianPrice,
} from "@/core/utils/formatters";

function TransactionsPage() {
  const { data, isPending, isError } = useGetUserTransactions();
  const transactionsList = data?.data ?? [];

  if (isPending) return <p>در حال دریافت لیست تراکنش‌ها</p>;

  if (isError) return <p>خطا در دریافت لیست تراکنش‌ها</p>;

  if (transactionsList.length === 0) return <EmptyTours />;

  return (
    <div className="overflow-hidden my-[20px] border-1 border-black/25 rounded-[10px] lg:flex-3">
      <table className="w-full text-center">
        <thead className="fw-400 border-b border-black/25 bg-black/10 rounded-t-lg">
          <tr className="h-[40px]">
            <th className="text-secondary/80 text-[12px] lg:text-[16px] lg:text-black fw-400">
              تاریخ و ساعت
            </th>

            <th className="text-secondary/80 text-[12px] lg:text-[16px] lg:text-black fw-400">
              مبلغ تومان
            </th>

            <th className="hidden lg:table-cell text-secondary/80 text-[12px] lg:text-[16px] lg:text-black fw-400">
              نوع تراکنش
            </th>

            <th className="text-secondary/80 text-[12px] lg:text-[16px] lg:text-black fw-400">
              شماره سفارش
            </th>
          </tr>
        </thead>

        <tbody className="text-[13px] lg:text-[14px] fw-300 text-black">
          {transactionsList.map((transaction) => (
            <tr key={transaction.id} className="h-[40px]">
              <td className="text-[11px] lg:text-[14px]">
                {toPersianDateTime(transaction.createdAt)}
              </td>

              <td>
                {toPersianPrice(transaction.amount)}
              </td>

              <td className="hidden lg:table-cell">
                {transaction?.type === "Purchase"
                  ? "پرداخت آزمایشی"
                  : "در انتظار پرداخت"}
              </td>

              <td className="align-middle whitespace-nowrap">
                <span className="hidden lg:inline ml-2">
                  سفارش
                </span>
                {toPersianDigits(transaction.id.slice(0, 8))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionsPage;
