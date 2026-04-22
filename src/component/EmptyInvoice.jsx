import React from 'react'
import emptypic from "../assets/Emailcampaign_Flatline2.jpg"

const EmptyInvoice = () => {
    return (
        <div className="bg-white dark:bg-[#1E2139] rounded-[2rem] p-16 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 dark:border-transparent mt-8 transition-colors duration-300">
            <div className="w-64 h-64 mb-10">
                <img src={emptypic} alt="No invoices" className="w-full h-full object-contain dark:opacity-80" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 transition-colors">There is nothing here</h3>
            <p className="text-gray-500 dark:text-[#DFE3FA] max-w-xs mx-auto text-lg leading-relaxed transition-colors">
                Create an invoice by clicking the <span className="font-bold text-indigo-600 dark:text-indigo-400">New Invoice</span> button and get started.
            </p>
        </div>
    )
}

export default EmptyInvoice