import React from 'react'
import { useState } from 'react'
import Invoicescontent from '../component/Invoicelist'
import EmptyInvoice from '../component/EmptyInvoice'
import Modal from '../component/InvoiceForm'
import { useStore } from '../store/store'
import Header from '../component/ui/Header'

const Invoice = () => {
    const [filter, setFilter] = useState("all")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const { invoices, clearInvoices } = useStore();


    return (
        <div className="space-y-8 relative">

            <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                <div>
                    <h1 className='text-3xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors'>Invoices</h1>
                    <p className='text-gray-500 dark:text-[#DFE3FA] font-medium transition-colors'>There are {invoices.length} total invoices</p>
                </div>
                <div className='flex items-center gap-4'>
                    <div className="relative">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="appearance-none dark:bg-[#1E2139] border-none pr-10 pl-4 py-3  font-bold text-gray-900 dark:text-white  hover:shadow-md transition-all cursor-pointer outline-none"
                        >
                            <option value="all">Filter by status</option>
                            <option value="all">All</option>
                            <option value="draft">Draft</option>
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </div>
                    </div>

                    <button
                        className='bg-[#7C5DFF] hover:bg-[#9277FF] text-white px-4 py-3 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-100 dark:shadow-indigo-900/20 active:scale-95 whitespace-nowrap'
                        onClick={() => setIsModalOpen(true)}
                    >
                        <div className='w-7 h-7 bg-white rounded-full flex items-center justify-center text-white font-black'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" className='text-indigo-600' viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                        </div>
                        New Invoice
                    </button>
                </div>
            </div>

            {/* Empty State */}
            {invoices.length === 0 ? <EmptyInvoice /> : <Invoicescontent filter={filter} />}

            {/* Invoice Modal Overlay */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <button
                onClick={clearInvoices}
                className="text-xs text-gray-400 hover:text-rose-500 transition-colors"
            >
                Clear Invoices
            </button>
        </div>
    )
}

export default Invoice