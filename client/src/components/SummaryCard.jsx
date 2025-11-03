import React from 'react'
import { useSelector } from 'react-redux';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../utils/Card';


export default React.memo(function SummaryCard() {
  const { summary } = useSelector((s) => s.transactions);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <Card title={"Total Income"} icon={<TrendingUp className="text-green-500" size={24} />} value={summary.totalIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })} css={"text-green-600"} />
        <Card title={"Total Expenses"} icon={ <TrendingDown className="text-red-500" size={24} />} value={summary.totalExpense.toLocaleString('en-IN', { minimumFractionDigits: 2 })} css={"text-red-600"} />
        <Card title={"Total Balance"} icon={<DollarSign className="text-blue-500" size={24} />} value={summary.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })} css={"text-blue-500"} />
        
      </div>
    </>
  )
})
