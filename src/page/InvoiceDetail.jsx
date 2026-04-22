import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useStore } from '../store/store'
import { ChevronLeft, Edit, Trash2, CheckCircle, AlertTriangle } from 'lucide-react'
import InvoiceForm from '../component/InvoiceForm'
import ConfirmDelete from '../component/ConfirmDelete'
import { getStatusStyles } from '../constant/color'

const InvoiceDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { invoices, removeInvoice, updateInvoice } = useStore()
    const invoice = invoices.find((invoice) => invoice.id === id)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

    if (!invoice) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 transition-colors">Invoice not found</h2>
                <button
                    onClick={() => navigate('/')}
                    className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-2 transition-colors"
                >
                    <ChevronLeft size={20} /> Back to Invoices
                </button>
            </div>
        )
    }



    const handleDelete = () => {
        setIsDeleteModalOpen(true)
    }

    const confirmDelete = () => {
        removeInvoice(id)
        navigate('/')
    }

    const handleMarkAsPaid = () => {
        updateInvoice(id, { ...invoice, status: 'paid' })
    }

    return (
        <div className="max-w-3xl mx-auto pb-20 sm:pb-20 animate-slide-in">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="group flex items-center gap-4 mb-8 text-sm font-bold text-gray-500 dark:text-[#DFE3FA] hover:text-gray-900 dark:hover:text-white transition-colors"
            >
                <div className="p-2 rounded-full group-hover:bg-gray-200 dark:group-hover:bg-[#252945] transition-colors">
                    <ChevronLeft size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                Go Back
            </button>

            {/* Status & Actions Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-[#1E2139] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-transparent mb-6 gap-6 transition-colors duration-300">
                <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                    <span className="text-gray-400 dark:text-[#DFE3FA] font-medium transition-colors">Status</span>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-bold capitalize text-sm ${getStatusStyles(invoice.status)} transition-colors`}>
                        <div className={`w-2 h-2 rounded-full ${invoice.status === 'paid' ? 'bg-emerald-500' : invoice.status === 'pending' ? 'bg-amber-500' : 'bg-slate-500'}`} />
                        {invoice.status}
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto hidden sm:flex">
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-gray-50 dark:bg-[#252945] border border-gray-200 dark:border-transparent text-gray-600 dark:text-[#DFE3FA] font-bold text-sm hover:bg-gray-100 dark:hover:bg-white dark:hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
                    >
                        <Edit size={16} /> Edit
                    </button>
                    <button
                        onClick={handleDelete}
                        className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-sm hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all flex items-center justify-center gap-2 border border-rose-100 dark:border-transparent"
                    >
                        <Trash2 size={16} /> Delete
                    </button>
                    {invoice.status !== 'paid' && (
                        <button
                            onClick={handleMarkAsPaid}
                            className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-[#7c5dfa] text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 flex items-center justify-center gap-2"
                        >
                            <CheckCircle size={16} /> Mark as Paid
                        </button>
                    )}
                </div>
            </div>

            {/* Invoice Main Card */}
            <div className="bg-white dark:bg-[#1E2139] rounded-2xl p-6 md:p-12 shadow-sm border border-gray-100 dark:border-transparent text-gray-900 dark:text-white transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
                    <div>
                        <h1 className="text-2xl font-bold mb-2 uppercase">
                            <span className="text-gray-400 dark:text-gray-500">#</span>{invoice.id}
                        </h1>
                        <p className="text-gray-500 dark:text-[#DFE3FA] text-sm transition-colors">{invoice.description || 'Project Description'}</p>
                    </div>
                    <div className="text-left md:text-right text-gray-500 dark:text-[#DFE3FA] text-sm leading-relaxed transition-colors">
                        <p>{invoice.senderStreet || '19 Union Terrace'}</p>
                        <p>{invoice.senderCity || 'London'}</p>
                        <p>{invoice.senderPostCode || 'E1 3EZ'}</p>
                        <p>{invoice.senderCountry || 'United Kingdom'}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
                    <div className="space-y-8">
                        <div>
                            <p className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-3 transition-colors">Invoice Date</p>
                            <p className="text-lg font-bold">{invoice.dateNow || invoice.date || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-3 transition-colors">Payment Due</p>
                            <p className="text-lg font-bold">{invoice.date}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-3 transition-colors">Bill To</p>
                        <p className="text-lg font-bold mb-3">{invoice.name || invoice.clientName}</p>
                        <div className="text-gray-500 dark:text-[#DFE3FA] text-sm leading-relaxed transition-colors">
                            <p>{invoice.clientStreet || '84 Church Way'}</p>
                            <p>{invoice.clientCity || 'Bradford'}</p>
                            <p>{invoice.clientPostCode || 'BD1 9PB'}</p>
                            <p>{invoice.clientCountry || 'United Kingdom'}</p>
                        </div>
                    </div>

                    <div className="col-span-2 md:col-span-1">
                        <p className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-3 transition-colors">Sent to</p>
                        <p className="text-lg font-bold break-all">{invoice.clientEmail || 'mail@example.com'}</p>
                    </div>
                </div>

                {/* Items Table */}
                <div className="rounded-t-xl overflow-hidden mt-12 bg-gray-50 dark:bg-[#252945] transition-colors">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="text-gray-500 dark:text-[#DFE3FA] font-medium transition-colors">
                                <th className="text-left p-6">Item Name</th>
                                <th className="text-center p-6 hidden sm:table-cell">QTY.</th>
                                <th className="text-right p-6 hidden sm:table-cell">Price</th>
                                <th className="text-right p-6">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} className="font-bold border-b border-gray-100 dark:border-gray-700/50 last:border-none transition-colors">
                                    <td className="p-6 pt-2 pb-4">
                                        {item.name}
                                        <div className="sm:hidden text-gray-400 dark:text-gray-500 mt-1 transition-colors">
                                            {item.quantity} x £{item.price}
                                        </div>
                                    </td>
                                    <td className="text-center p-6 pt-2 pb-4 text-gray-500 dark:text-[#DFE3FA] hidden sm:table-cell transition-colors">{item.quantity}</td>
                                    <td className="text-right p-6 pt-2 pb-4 text-gray-500 dark:text-[#DFE3FA] hidden sm:table-cell transition-colors">£{item.price}</td>
                                    <td className="text-right p-6 pt-2 pb-4">£{(item.quantity * item.price)}</td>
                                </tr>
                            )) || (
                                    <tr className="font-bold">
                                        <td className="p-6 pt-2 pb-4">Standard Service</td>
                                        <td className="text-center p-6 pt-2 pb-4 text-gray-500 dark:text-[#DFE3FA] hidden sm:table-cell transition-colors">1</td>
                                        <td className="text-right p-6 pt-2 pb-4 text-gray-500 dark:text-[#DFE3FA] hidden sm:table-cell transition-colors">£{invoice.amount?.toFixed(2)}</td>
                                        <td className="text-right p-6 pt-2 pb-4">£{invoice.amount?.toFixed(2)}</td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>

                {/* Amount Due Footer */}
                <div className="flex justify-between items-center bg-[#373B53] dark:bg-[#0C0E16] rounded-b-xl p-8 text-white transition-colors duration-300">
                    <p className="text-sm font-medium">Amount Due</p>
                    <p className="text-2xl md:text-3xl font-bold">£{invoice.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>

            </div>


            {/* Edit Invoice Modal */}
            <InvoiceForm
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                invoice={invoice}
            />

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <ConfirmDelete invoice={invoice} setIsDeleteModalOpen={setIsDeleteModalOpen} confirmDelete={confirmDelete} />
            )}
            {/* Mobile Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 sm:hidden bg-white dark:bg-[#1E2139] border-t border-gray-100 dark:border-[#252945] p-4 flex items-center justify-center gap-3 z-40 transition-colors duration-300">
                <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="px-5 py-3 rounded-full bg-gray-50 dark:bg-[#252945] border border-gray-200 dark:border-transparent text-gray-600 dark:text-[#DFE3FA] font-bold text-sm hover:bg-gray-100 dark:hover:bg-white dark:hover:text-indigo-600 transition-all flex items-center justify-center"
                >
                    Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="px-5 py-3 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-sm hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all flex items-center justify-center gap-2 border border-rose-100 dark:border-transparent"
                >
                    Delete
                </button>
                {invoice.status !== 'paid' && (
                    <button
                        onClick={handleMarkAsPaid}
                        className="flex-1 px-4 py-3 rounded-full bg-[#7c5dfa] text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 flex items-center justify-center gap-2"
                    >
                        Mark as Paid
                    </button>
                )}
            </div>
        </div>
    )
}

export default InvoiceDetail
