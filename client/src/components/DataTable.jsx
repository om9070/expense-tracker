import React, { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Edit } from 'lucide-react';
import { editList, removeListData, setError } from '../redux/transactionsSlice';
import { API_BASE } from '../helper/api';


export default React.memo(function DataTable() {
  const dispatch = useDispatch()
  const { list, loading } = useSelector((s) => s.transactions);


  const handleEdit = useCallback(
  (_id) => {
    try {
      const findFilter = list.find(e => e._id === _id);
      if (findFilter) {
        dispatch(editList(findFilter));
      }
    } catch (error) {
      dispatch(setError(error.message));
    }
  },
  [list, dispatch] // dependencies
);



const handleDelete = useCallback(
  async (_id) => {
    try {
      const res = await fetch(`${API_BASE}/transactions/${_id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Remove deleted transaction from Redux list
        dispatch(removeListData(_id));
      } else {
        dispatch(setError(data.message || 'Failed to delete transaction'));
      }
    } catch (error) {
      dispatch(setError(error.message || 'Something went wrong'));
    }
  },
  [dispatch] // dependencies
);


  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Recent Transactions</h3>
        {loading ? (
          <div className="text-center py-8 text-slate-600">Loading transactions...</div>
        ) : list.length === 0 ? (
          <div className="text-center py-8 text-slate-600">No transactions found</div>
        ) : (
          <div className="space-y-3">


            <div className="relative flex flex-col w-full h-full overflow-scroll text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
              <table className="w-full text-left table-auto min-w-max">
                <thead>
                  <tr>
                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500">
                        Type
                      </p>
                    </th>
                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500">
                        Category
                      </p>
                    </th>
                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500">
                        Description
                      </p>
                    </th>
                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500">
                        Amount
                      </p>
                    </th>

                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500">
                        Date
                      </p>
                    </th>
                    <th className="p-4 border-b border-slate-300 bg-slate-50">
                      <p className="block text-sm font-normal leading-none text-slate-500"></p>
                    </th>
                  </tr>
                </thead>
                <tbody>

                  {
                    list.map((data, id) => {
                      return (
                        <>
                          <tr className="hover:bg-slate-50" key={id}>
                            <td className="p-4 border-b border-slate-200">
                              <p className={`block p-2 rounded-xl text-sm text-slate-800 ${data.type === 'income'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                                }`}>
                                {data.type}
                              </p>
                            </td>
                            <td className="p-4 border-b border-slate-200">
                              <p className="block text-sm text-slate-800">
                                {data.category}
                              </p>
                            </td>
                            <td className="p-4 border-b border-slate-200">
                              <p className="block text-sm text-slate-800">
                                {data.description}
                              </p>
                            </td>
                            <td className="p-4 border-b border-slate-200">
                              <p className="block text-sm text-slate-800">
                                {data.amount}
                              </p>
                            </td>
                            <td className="p-4 border-b border-slate-200">
                              <p className="block text-sm text-slate-800">
                                {data.date.split("T")[0]}
                              </p>
                            </td>
                            <td className="p-4 border-b border-slate-200">
                              <div className="flex justify-center gap-3 text-gray-600">
                                <button
                                  onClick={() => handleEdit(data._id)}
                                  className="hover:text-blue-600 transition-colors"
                                  aria-label="Edit"
                                >
                                  <Edit size={20} />
                                </button>

                                <button
                                  onClick={() => handleDelete(data._id)}
                                  className="hover:text-red-600 transition-colors"
                                  aria-label="Delete"
                                >
                                  <Trash2 size={20} />
                                </button>
                              </div>

                            </td>
                          </tr>

                        </>
                      )
                    })
                  }

                </tbody>
              </table>
            </div>




          </div>
        )}
      </div>
    </>
  )
})
