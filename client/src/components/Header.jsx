import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setOpenForm } from '../redux/transactionsSlice'
import { PlusCircle } from 'lucide-react';

export default React.memo(function Header() {
    const dispatch=useDispatch()
    const { openForm } = useSelector((s) => s.transactions);

  return (
    <>
    <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Expense Tracker</h1>
          <p className="text-slate-600">Track your income and expenses efficiently</p>
        </div>
        <button
          onClick={() => dispatch(setOpenForm(!openForm))}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg transition-colors"
        >
          <PlusCircle size={20} />
          Add Transaction
        </button>
      </div>
    </>
  )
})
