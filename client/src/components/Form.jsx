import React, { useCallback } from 'react'
import FormItem from '../utils/FormItem'
import { useDispatch, useSelector } from 'react-redux';
import { startLoading, setError, setOpenForm, addListData, resetEditList, updateListData } from "../redux/transactionsSlice";
import { API_BASE } from '../helper/api';



export default React.memo(function Form() {
  const dispatch = useDispatch()
  const { openForm, editListData } = useSelector((s) => s.transactions);
  const { _id } = editListData;

  
  const handleSubmit = useCallback(
  async (formData) => {
    dispatch(startLoading(true));
    dispatch(setError(''));

    try {
      let res;

      if (_id) {
        // Update existing transaction
        res = await fetch(`${API_BASE}/transactions/${_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } else {
        // Create new transaction
        res = await fetch(`${API_BASE}/transactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      }

      const data = await res.json();

      if (res.ok) {
        dispatch(setOpenForm(false));

        if (_id) {
          dispatch(updateListData(data));
          dispatch(resetEditList());
        } else {
          dispatch(addListData(data));
        }
      } else {
        dispatch(setError(data.message || 'Failed to save transaction'));
      }
    } catch (err) {
      dispatch(setError('Network error. Make sure the backend is running.'));
    } finally {
      dispatch(startLoading(false));
      dispatch(resetEditList());
    }
  },
  [dispatch, _id] // Dependencies
);

  return (
    <>
      {openForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">New Transaction</h2>

          <FormItem
            onSubmit={handleSubmit}
          />

        </div>
      )}
    </>
  )
})

