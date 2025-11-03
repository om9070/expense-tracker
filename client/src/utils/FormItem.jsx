import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { resetEditList, setOpenForm } from "../redux/transactionsSlice";
import { CATEGORIES } from "../helper/common";
import { useCallback } from "react";



export default function FormItem({ onSubmit }) {

    const dispatch = useDispatch()
    const { loading, editListData } = useSelector((s) => s.transactions);
    const { amount, category, date, description, type } = editListData;

    const validationSchema = Yup.object({
        type: Yup.string().oneOf(["income", "expense"]).required("Type is required"),
        amount: Yup.number()
            .positive("Amount must be positive")
            .min(0.01, "Minimum amount is 0.01")
            .required("Amount is required"),
        category: Yup.string().required("Category is required"),
        date: Yup.date().required("Date is required"),
        description: Yup.string()
            .min(3, "Description must be at least 3 characters")
            .required("Description is required"),
    });

    // ✅ Initial Form Values
    const initialValues = {
        type: type || "expense",
        amount: amount ?? "",
        category: category ?? "",
        date: date ? new Date(date).toISOString().split("T")[0] : "",
        description: description ?? "",
    };

   

    const handleSubmit = useCallback(
  async (values, { resetForm }) => {
    await onSubmit(values);
    resetForm();
  },
  [onSubmit] // Dependency array: recreate only if onSubmit changes
);

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize // ✅ important

        >
            {({ values, setFieldValue }) => (
                <Form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Type */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Type
                            </label>
                            <Field
                                as="select"
                                name="type"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                onChange={(e) => {
                                    setFieldValue("type", e.target.value);
                                    setFieldValue("category", ""); // reset category on type change
                                }}
                            >
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </Field>
                            <ErrorMessage
                                name="type"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>

                        {/* Amount */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Amount
                            </label>
                            <Field
                                type="number"
                                step="0.01"
                                name="amount"
                                placeholder="0.00"
                                min="0.01"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <ErrorMessage
                                name="amount"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Category
                            </label>
                           
                            <Field
                                as="select"
                                name="category"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Select Category</option>
                                {CATEGORIES[values.type]?.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </Field>
                            <ErrorMessage
                                name="category"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>

                        {/* Date */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Date
                            </label>
                            <Field
                                type="date"
                                name="date"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <ErrorMessage
                                name="date"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Description
                            </label>
                            <Field
                                type="text"
                                name="description"
                                placeholder="Enter description"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <ErrorMessage
                                name="description"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-3 rounded-lg transition-colors"
                        >
                            {loading ? "Adding..." : "Add Transaction"}
                        </button>
                        <button
                            type="button"
                            onClick={() => dispatch(setOpenForm(false), dispatch(resetEditList())
                            )}
                            className="px-6 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </Form>
            )}
        </Formik>
    );
}
