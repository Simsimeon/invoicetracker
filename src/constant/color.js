export const getStatusColors = (status) => {
    switch (status) {
        case 'paid':
            return {
                bg: 'bg-emerald-50/50 dark:bg-emerald-500/10',
                text: 'text-emerald-600 dark:text-emerald-400',
                dot: 'bg-emerald-500',
                ring: 'ring-emerald-600/10 dark:ring-emerald-400/20'
            };
        case 'pending':
            return {
                bg: 'bg-amber-50/50 dark:bg-amber-500/10',
                text: 'text-amber-600 dark:text-amber-400',
                dot: 'bg-amber-500',
                ring: 'ring-amber-600/10 dark:ring-amber-400/20'
            };
        case 'draft':
            return {
                bg: 'bg-slate-50/50 dark:bg-[#DFE3FA]/10',
                text: 'text-slate-600 dark:text-[#DFE3FA]',
                dot: 'bg-slate-500',
                ring: 'ring-slate-600/10 dark:ring-[#DFE3FA]/20'
            };
        default:
            return {
                bg: 'bg-gray-50/50 dark:bg-gray-800/50',
                text: 'text-gray-600 dark:text-gray-400',
                dot: 'bg-gray-500',
                ring: 'ring-gray-600/10 dark:ring-gray-400/20'
            };
    }
}
export const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
        case 'paid':
            return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-transparent'
        case 'pending':
            return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-transparent'
        case 'draft':
            return 'bg-slate-50 text-slate-600 border-slate-100 dark:bg-[#DFE3FA]/10 dark:text-[#DFE3FA] dark:border-transparent'
        default:
            return 'bg-gray-50 text-gray-600 border-gray-100 dark:bg-gray-800/50 dark:text-gray-400 dark:border-transparent'
    }
}