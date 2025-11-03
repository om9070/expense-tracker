import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Filter } from 'lucide-react';

import { setFilterEndDate, setFilterStateDate, setFilterCategory, setFilterType,clearFilterData } from "../redux/transactionsSlice";
import { CATEGORIES } from '../helper/common';


export default React.memo(function FilterDropDown() {
      const dispatch = useDispatch();

      const { filterData } = useSelector((s) => s.transactions);
       const { type,category,startDate, endDate}=filterData;


  return (
    <>
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} />
          <h3 className="text-xl font-bold text-slate-800">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={type}
            onChange={(e) => dispatch(setFilterType(e.target.value))}
            className="px-4 py-2 border border-slate-300 rounded-lg"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={category}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
            className="px-4 py-2 border border-slate-300 rounded-lg"
          >
            <option value="">All Categories</option>
            {[...CATEGORIES.income, ...CATEGORIES.expense].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => dispatch(setFilterStateDate(e.target.value))}
            className="px-4 py-2 border border-slate-300 rounded-lg"
            placeholder="Start Date"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) =>dispatch(setFilterEndDate(e.target.value))}
            className="px-4 py-2 border border-slate-300 rounded-lg"
            placeholder="End Date"
          />
        </div>
        <button
          onClick={() => dispatch(clearFilterData())}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear Filters
        </button>
      </div>
    </>
  )
})
