import React from 'react'
import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


export default React.memo(function Charts() {
  const { list } = useSelector((s) => s.transactions);


const getTypeChartData = useCallback(() => {
  let income = 0;
  let expense = 0;
  list.forEach(t => {
    if (t.type === "income") income += t.amount;
    else if (t.type === "expense") expense += t.amount;
  });
  return [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];
}, [list]);


  const getCategoryChartData = useCallback(() => {
  const categoryData = {};
  
  list.forEach(t => {
    if (!categoryData[t.category]) {
      categoryData[t.category] = 0;
    }
    categoryData[t.category] += t.amount;
  });

  return Object.entries(categoryData).map(([name, value]) => ({ name, value }));
}, [list]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Income vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={getTypeChartData()}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {getTypeChartData().map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={getCategoryChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  )
})
