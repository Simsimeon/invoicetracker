import React from 'react'
import { useStore } from '../store/store'
import { getStatusColors } from '../constant/color'
import { Link } from 'react-router'
const Invoicescontent = ({ filter }) => {
    const invoices = useStore((state) => state.invoices)
    const filteredInvoices = filter === 'all'
        ? invoices
        : invoices.filter(invoice => invoice.status === filter);



    return (
        <div className='mt-10 space-y-4 pb-20'>
            {filteredInvoices.map((invoice) => {
                const colors = getStatusColors(invoice.status);
                return (

                    <Link to={`/invoice/${invoice.id}`} key={invoice.id}>
                        <div
                            className=' mt-4 group bg-white dark:bg-[#1E2139] rounded-2xl p-4 md:p-6 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-4 gap-y-3 shadow-sm border border-slate-100 dark:border-transparent hover:border-indigo-400/30 dark:hover:border-indigo-400/30 hover:shadow-xl hover:shadow-indigo-500/5 dark:hover:shadow-indigo-500/10 transition-all duration-300 cursor-pointer relative overflow-hidden'
                        >
                            {/* Interactive hover indicator */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />

                            <div className='flex items-center gap-6 md:gap-10 flex-1 min-w-[280px]'>
                                <span className='font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
                                    <span className="text-slate-400 font-medium mr-0.5">#</span>{invoice.id}
                                </span>
                                {/* <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8"> */}
                                <span className=' hidden sm:flex text-slate-500 dark:text-[#DFE3FA] text-sm font-medium transition-colors'>
                                    Due {invoice.date}
                                </span>
                                <span className='text-slate-900 dark:text-white font-semibold transition-colors ml-auto sm:ml-0'>
                                    {invoice.name}
                                </span>
                                {/* </div> */}
                            </div>

                            <div className='flex items-center justify-between md:justify-end gap-6 md:gap-10 w-full md:w-auto flex-1 md:flex-initial'>
                                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8">
                                    <span className=' sm:hidden text-slate-500 dark:text-[#DFE3FA] text-sm font-medium transition-colors'>
                                        Due {invoice.date}
                                    </span>
                                    <span className='text-xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors'>
                                        £{invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>

                                <div className='flex items-center gap-4'>

                                    <div className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold capitalize text-[13px] tracking-wide ring-1 ring-inset ${colors.bg} ${colors.text} ${colors.ring} min-w-[115px] justify-center shadow-sm`}>
                                        <div className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
                                        {invoice.status}
                                    </div>

                                    <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 text-slate-400 group-hover:text-indigo-600 transition-all duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    )
}

export default Invoicescontent