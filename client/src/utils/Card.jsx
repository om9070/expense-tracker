
import React from "react"
export default React.memo( function Card({ title, icon, value, css }) {
  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-600 font-medium">{title}</span>
          {icon}
        </div>
        <p className={`text-3xl font-bold ${css} `}>
          ₹{value}
        </p>
      </div>
    </>
  )
})
