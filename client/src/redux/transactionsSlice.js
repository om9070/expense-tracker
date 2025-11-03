import { createSlice } from "@reduxjs/toolkit";

const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    list: [],
    loading: false,
    error: false,
    openForm: false,
    pagination: {
      currentPage: 1,
      totalPages: 0,
      totalCount: 0,
    },
    summary: {
      totalIncome: 0,
      totalExpense: 0,
      totalAmount: 0,
    },
    filterData: {
      type: "",
      category: "",
      startDate: "",
      endDate: "",
    },
    editListData: {},
    editMode: false,
  },
  reducers: {
    startLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setTransactions: (state, action) => {
      state.loading = false;
      const payload = action.payload;
      state.list = payload.data || [];
      state.pagination = {
        currentPage: payload.pagination.currentPage || 1,
        totalPages: payload.pagination.totalPages || 0,
        totalCount: payload.pagination.totalCount || 0,
      };
      state.summary = payload.summary || state.summary;
    },
    setError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setPage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    setOpenForm: (state, action) => {
      state.openForm = action.payload;
    },
    setFilterType: (state, action) => {
      state.filterData.type = action.payload;
    },
    setFilterCategory: (state, action) => {
      state.filterData.category = action.payload;
    },
    setFilterStateDate: (state, action) => {
      state.filterData.startDate = action.payload;
    },
    setFilterEndDate: (state, action) => {
      state.filterData.endDate = action.payload;
    },
    clearFilterData: (state) => {
      state.filterData = {
        type: "",
        category: "",
        startDate: "",
        endDate: "",
      };
    },
    addListData: (state, action) => {
      state.list = [...state.list, action.payload];
    },
    editList: (state, action) => {
      state.editListData = action.payload;
      state.editMode = true;
      state.openForm = true;
    },
    resetEditList: (state) => {
      state.editListData = {};
      state.editMode = false;
      state.openForm = false;
    },
    updateListData: (state, action) => {
      const updatedItem = action.payload;
      state.list = state.list.map((item) =>
        item._id === updatedItem._id ? updatedItem : item
      );
    },
    removeListData: (state, action) => {
      state.list = state.list.filter((item) => item._id !== action.payload);
    },
  },
});

export const {
  startLoading,
  setTransactions,
  setError,
  setPage,
  setOpenForm,
  setFilterType,
  setFilterCategory,
  setFilterStateDate,
  setFilterEndDate,
  clearFilterData,
  addListData,
  editList,
  resetEditList,
  updateListData,
  removeListData
} = transactionsSlice.actions;
export default transactionsSlice.reducer;
