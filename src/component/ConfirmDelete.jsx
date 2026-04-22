import React from 'react'
import { AlertTriangle } from 'lucide-react'


const ConfirmDelete = ({ invoice, setIsDeleteModalOpen, confirmDelete }) => {
    return (
        <div className="fixed inset-0 z-50 flex sm:mt-20 mb-40 items-end sm:items-start justify-center px-4">
            <div
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={() => setIsDeleteModalOpen(false)}
            />
            <div className="relative bg-white dark:bg-[#1E2139] rounded-2xl p-8 md:p-12 max-w-md w-full shadow-2xl animate-slide-in transition-colors">
                <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-500/10 flex items-center justify-center mb-6">
                    <AlertTriangle size={24} className="text-rose-600 dark:text-rose-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Confirm Deletion</h2>
                <p className="text-gray-500 dark:text-[#DFE3FA] text-sm leading-relaxed mb-8 transition-colors">
                    Are you sure you want to delete invoice <span className="font-bold text-gray-700 dark:text-white">#{invoice.id}</span>? This action cannot be undone.
                </p>
                <div className="flex items-center justify-end gap-3">
                    <button
                        onClick={() => setIsDeleteModalOpen(false)}
                        className="px-6 py-3 rounded-full bg-gray-50 dark:bg-[#252945] border border-gray-200 dark:border-transparent text-gray-600 dark:text-[#DFE3FA] font-bold text-sm hover:bg-gray-100 dark:hover:bg-white dark:hover:text-indigo-600 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmDelete}
                        className="px-6 py-3 rounded-full bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 dark:shadow-rose-900/40"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmDelete