import {   useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { startLoading, setTransactions, setError } from "../redux/transactionsSlice";
import { API_BASE } from '../helper/api';
import Header from '../components/Header';
import SummaryCard from '../components/SummaryCard';
import FilterDropDown from '../components/FilterDropDown';
import Charts from '../components/Charts';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Form from '../components/Form';
import { X  } from 'lucide-react';



export default function Home() {
  const dispatch = useDispatch();

  const {  error, pagination, filterData } = useSelector((s) => s.transactions);

  const { currentPage} = pagination;


  useEffect(() => {
  const fetchTransactions = async () => {
    dispatch(startLoading(true));
    dispatch(setError(""));
    try {
      const params = new URLSearchParams();
      Object.entries(filterData).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      params.append("page", currentPage);

      const res = await fetch(`${API_BASE}/transactions?${params}`);
      const data = await res.json();

      if (res.ok) dispatch(setTransactions(data));
      else dispatch(setError("Failed to fetch transactions"));
    } catch {
      dispatch(setError("Network error. Make sure the backend is running."));
    } finally {
      dispatch(startLoading(false));
    }
  };

  fetchTransactions();
}, [currentPage, filterData, dispatch]);




  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header />
        

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border flex flex-row justify-around border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
           <p>
            {error}
            </p> 
            <p onClick={()=>dispatch(startLoading(false))}>
            <X  size={10}/>
            </p>
          </div>
        )}

        {/* Add Transaction Form */}
        <Form/>

        {/* Summary Cards */}
        <SummaryCard />

        {/* Charts */}
        <Charts/>

        {/* Filters */}
        <FilterDropDown />

        {/* Transactions List */}
        <DataTable/>

        {/* 🧭 Pagination Controls */}
        <Pagination/>
      </div>
    </div>
  );
}