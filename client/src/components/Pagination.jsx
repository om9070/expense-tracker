import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {  setPage } from "../redux/transactionsSlice";
import { useCallback } from 'react';


export default React.memo(function Pagination() {
    const dispatch=useDispatch();
    const {  pagination } = useSelector((s) => s.transactions);
  const { currentPage, totalPages } = pagination;

  

  const handlePageChange = useCallback(
  (page) => {
    if (page >= 1 && page <= totalPages) {
      dispatch(setPage(page));
    }
  },
  [dispatch, totalPages] // dependencies
);

  return (
    <>
     <div className="flex justify-center gap-2 p-4 border-t border-slate-200">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-1 rounded ${currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
    </>
  )
})
