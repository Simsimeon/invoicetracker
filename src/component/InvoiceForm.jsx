import React, { useEffect } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, Trash } from 'lucide-react'
import { useStore } from '../store/store'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import generateInvoiceId from '../service/generateId'

const Modal = ({ isOpen, onClose, invoice = null }) => {
    const isEditMode = !!invoice;
    const { addInvoice, updateInvoice } = useStore();

    const {
        register,
        handleSubmit,
        control,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            items: [{ name: '', quantity: 1, price: 0 }],
            invoiceDate: new Date(),
            paymentTerms: "30"
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });

    useEffect(() => {
        if (invoice && isOpen) {
            // Transform common store format to form format if needed
            const formValues = {
                ...invoice,
                clientName: invoice.name || invoice.clientName,
                invoiceDate: invoice.date ? new Date(invoice.date) : new Date(),
                paymentTerms: invoice.paymentTerms || "30",
                items: invoice.items || [{ name: '', quantity: 1, price: 0 }]
            };
            reset(formValues);
        } else if (!invoice && isOpen) {
            reset({
                senderStreet: '',
                senderCity: '',
                senderPostCode: '',
                senderCountry: '',
                clientName: '',
                clientEmail: '',
                clientStreet: '',
                clientCity: '',
                clientPostCode: '',
                clientCountry: '',
                invoiceDate: new Date(),
                paymentTerms: "30",
                description: '',
                items: [{ name: '', quantity: 1, price: 0 }]
            });
        }
    }, [invoice, isOpen, reset]);

    if (!isOpen) return null;

    const onSubmit = (data) => {
        const today = new Date();
        const formattedToday = today.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        const formattedDate = data.invoiceDate.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const finalData = {
            ...data,
            id: isEditMode ? invoice.id : generateInvoiceId(),
            status: isEditMode ? invoice.status : "pending",
            date: formattedDate,
            dateNow: formattedToday,
            name: data.clientName,
            amount: data.items.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.quantity)), 0),
        }


        if (isEditMode) {
            updateInvoice(invoice.id, finalData);
        } else {
            addInvoice(finalData);
        }
        onClose();
    };

    const onSaveAsDraft = (data) => {
        const today = new Date();
        const formattedToday = today.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        const formattedDate = data.invoiceDate.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const finalData = {
            ...data,
            id: isEditMode ? invoice.id : generateInvoiceId(),
            status: "draft",
            date: formattedDate,
            dateNow: formattedToday,
            name: data.clientName,
            amount: data.items.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.quantity)), 0),
        }



        if (isEditMode) {
            updateInvoice(invoice.id, finalData);
        } else {
            addInvoice(finalData);
        }
        onClose();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-start">
            <div
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={onClose}
            />
            <div className="relative bg-white dark:bg-[#141625] w-full max-w-2xl h-full overflow-y-auto p-8 md:p-14 animate-slide-in shadow-2xl transition-colors duration-300">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 transition-colors">
                    {isEditMode ? <>Edit <span className="text-gray-400 dark:text-gray-500 transition-colors">#</span>{invoice.id}</> : 'New Invoice'}
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 pb-20">
                    {/* Bill From */}
                    <section>
                        <p className="text-indigo-600 dark:text-indigo-400 font-bold mb-6 text-sm tracking-wide transition-colors">Bill From</p>
                        <div className='flex flex-col w-full'>
                            <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Street Address</label>
                            <input
                                {...register("senderStreet", { required: "Can't be empty" })}
                                className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.senderStreet ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                type="text"
                                placeholder='19 Union Street'
                            />
                            {errors.senderStreet && <span className="text-red-500 text-xs mt-1">{errors.senderStreet.message}</span>}
                        </div>
                        <div className='grid grid-cols-2 md:grid-cols-3 gap-6 mt-6'>
                            <div className='flex flex-col'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">City</label>
                                <input
                                    {...register("senderCity", { required: "Required" })}
                                    placeholder='London'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.senderCity ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.senderCity && <span className="text-red-500 text-xs mt-1">{errors.senderCity.message}</span>}
                            </div>
                            <div className='flex flex-col'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Post Code</label>
                                <input
                                    {...register("senderPostCode", { required: "Required" })}
                                    placeholder='EC1V 4QQ'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.senderPostCode ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.senderPostCode && <span className="text-red-500 text-xs mt-1">{errors.senderPostCode.message}</span>}
                            </div>
                            <div className='flex flex-col col-span-2 md:col-span-1'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Country</label>
                                <input
                                    {...register("senderCountry", { required: "Required" })}
                                    placeholder='United Kingdom'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.senderCountry ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.senderCountry && <span className="text-red-500 text-xs mt-1">{errors.senderCountry.message}</span>}
                            </div>
                        </div>
                    </section>

                    {/* Bill To */}
                    <section>
                        <p className="text-indigo-600 dark:text-indigo-400 font-bold mb-6 text-sm tracking-wide transition-colors">Bill To</p>
                        <div className='space-y-6'>
                            <div className='flex flex-col w-full'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Client's Name</label>
                                <input
                                    {...register("clientName", { required: "Required" })}
                                    placeholder='Alex Grim'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientName ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.clientName && <span className="text-red-500 text-xs mt-1">{errors.clientName.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Client's Email</label>
                                <input
                                    {...register("clientEmail", {
                                        required: "Required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email"
                                        }
                                    })}
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientEmail ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                    placeholder='e.g. email@example.com'
                                />
                                {errors.clientEmail && <span className="text-red-500 text-xs mt-1">{errors.clientEmail.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Street Address</label>
                                <input
                                    {...register("clientStreet", { required: "Required" })}
                                    placeholder='84 Church Road'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientStreet ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.clientStreet && <span className="text-red-500 text-xs mt-1">{errors.clientStreet.message}</span>}
                            </div>
                        </div>
                        <div className='grid grid-cols-2 md:grid-cols-3 gap-6 mt-6'>
                            <div className='flex flex-col'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">City</label>
                                <input
                                    {...register("clientCity", { required: "Required" })}
                                    placeholder='Bradford'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientCity ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.clientCity && <span className="text-red-500 text-xs mt-1">{errors.clientCity.message}</span>}
                            </div>
                            <div className='flex flex-col'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Post Code</label>
                                <input
                                    {...register("clientPostCode", { required: "Required" })}
                                    placeholder='BD1 9PB'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientPostCode ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.clientPostCode && <span className="text-red-500 text-xs mt-1">{errors.clientPostCode.message}</span>}
                            </div>
                            <div className='flex flex-col col-span-2 md:col-span-1'>
                                <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Country</label>
                                <input
                                    {...register("clientCountry", { required: "Required" })}
                                    placeholder='United Kingdom'
                                    className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.clientCountry ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                />
                                {errors.clientCountry && <span className="text-red-500 text-xs mt-1">{errors.clientCountry.message}</span>}
                            </div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className='flex flex-col w-full'>
                            <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Invoice Date</label>
                            <div className={`relative w-full bg-white dark:bg-[#1E2139] rounded-md border ${errors.invoiceDate ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'}`}>
                                <Controller
                                    control={control}
                                    name="invoiceDate"
                                    rules={{ required: "Required" }}
                                    render={({ field }) => (
                                        <DatePicker
                                            selected={field.value}
                                            onChange={(date) => field.onChange(date)}
                                            dateFormat="dd MMM yyyy"
                                            className={`${errors.invoiceDate ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                                            placeholderText="Select Date"
                                        />
                                    )}
                                />
                                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-600 dark:text-indigo-400 pointer-events-none transition-colors" />
                                {errors.invoiceDate && <span className="text-red-500 text-xs mt-1">{errors.invoiceDate.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Payment Terms</label>
                            <select
                                {...register("paymentTerms", { required: "Required" })}
                                className={`w-full bg-white dark:bg-[#1E2139] border ${errors.paymentTerms ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all appearance-none font-bold text-sm dark:text-white`}
                            >
                                <option value="1">Net 1 Day</option>
                                <option value="7">Net 7 Days</option>
                                <option value="14">Net 14 Days</option>
                                <option value="30">Net 30 Days</option>
                            </select>
                            {errors.paymentTerms && <span className="text-red-500 text-xs mt-1">{errors.paymentTerms.message}</span>}
                        </div>
                    </section>

                    <div className='flex flex-col w-full'>
                        <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Project Description</label>
                        <input
                            {...register("description", { required: "Required" })}
                            className={`placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border ${errors.description ? 'border-red-500' : 'border-gray-200 dark:border-[#252945]'} rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white`}
                            type="text"
                            placeholder='e.g. Graphic Design Service'
                        />
                        {errors.description && <span className="text-red-500 text-xs mt-1">{errors.description.message}</span>}
                    </div>

                    {/* Item List */}
                    <section>
                        <h3 className="text-gray-500 dark:text-[#DFE3FA] font-bold text-xl mb-4 transition-colors">Item List</h3>
                        <div className="space-y-4">
                            {fields.map((item, index) => (
                                <div key={item.id} className='grid grid-cols-12 gap-4 items-end'>
                                    <div className='col-span-12 md:col-span-5 flex flex-col'>
                                        <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Item Name</label>
                                        <input
                                            {...register(`items.${index}.name`, { required: true })}
                                            placeholder='e.g. Banner Design'
                                            className='placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border border-gray-200 dark:border-[#252945] rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white'
                                            type="text"
                                        />
                                    </div>
                                    <div className='col-span-3 md:col-span-2 flex flex-col'>
                                        <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Qty.</label>
                                        <input
                                            {...register(`items.${index}.quantity`, { required: true, min: 1 })}
                                            className='placeholder:text-black dark:placeholder:text-white w-full bg-white dark:bg-[#1E2139] border border-gray-200 dark:border-[#252945] rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm text-center dark:text-white'
                                            type="number"
                                        />
                                    </div>
                                    <div className='col-span-4 md:col-span-2 flex flex-col'>
                                        <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Price</label>
                                        <input
                                            {...register(`items.${index}.price`, { required: true, min: 0 })}
                                            className='w-full bg-white dark:bg-[#1E2139] border border-gray-200 dark:border-[#252945] rounded-md p-4 outline-none focus:border-indigo-500 transition-all font-bold text-sm dark:text-white'
                                            type="number"
                                            step="0.01"
                                        />
                                    </div>
                                    <div className='col-span-3 md:col-span-2 flex flex-col'>
                                        <label className="text-gray-500 dark:text-[#DFE3FA] text-sm mb-2 transition-colors">Total</label>
                                        <div className='p-4 text-gray-400 dark:text-gray-500 font-bold text-sm transition-colors'>
                                            {(watch(`items.${index}.quantity`) * watch(`items.${index}.price`) || 0).toFixed(2)}
                                        </div>
                                    </div>
                                    <div className='col-span-2 md:col-span-1 flex items-center justify-center pb-4'>
                                        <button
                                            type="button"
                                            onClick={() => remove(index)}
                                            className="text-gray-400 hover:text-rose-500 transition-colors"
                                        >
                                            <Trash className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={() => append({ name: '', quantity: 1, price: 0 })}
                            className='mt-8 w-full bg-gray-50 dark:bg-[#252945] hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-[#DFE3FA] p-4 rounded-full font-bold transition-all'
                        >
                            + Add New Item
                        </button>
                        {errors.items && <span className="text-red-500 text-xs mt-2 block">- All items must have a name, quantity and price</span>}
                    </section>

                    <div className="sticky bottom-0 bg-white dark:bg-[#141625] pt-6 pb-6 flex justify-between items-center border-t border-gray-100 dark:border-[#252945] transition-colors duration-300">
                        <button
                            type="button"
                            onClick={onClose}
                            className='bg-gray-50 dark:bg-[#252945] hover:bg-gray-100 dark:hover:bg-white font-semibold sm:font-bold dark:text-[#DFE3FA] dark:hover:text-indigo-600 px-4 sm:px-6 py-3 sm:py-4 rounded-full transition-all text-sm'
                        >
                            {isEditMode ? 'Cancel' : 'Discard'}
                        </button>
                        <div className='flex gap-2'>
                            {!isEditMode && (
                                <button
                                    type="button"
                                    onClick={handleSubmit(onSaveAsDraft)}
                                    className='bg-gray-800 dark:bg-[#373B53] hover:bg-gray-900 dark:hover:bg-[#0C0E16] text-gray-300 font-semibold sm:font-bold px-3 sm:px-6 py-3 sm:py-4 rounded-full tracking-tight transition-all text-sm'
                                >
                                    Save as Draft
                                </button>
                            )}
                            <button type="submit" className='bg-[#7c5dfa] hover:bg-[#9277ff] text-white px-3 sm:px-6 py-3 sm:py-4 rounded-full font-semibold sm:font-bold transition-all shadow-lg shadow-indigo-100 dark:shadow-indigo-900/40 text-sm'>
                                {isEditMode ? 'Save Changes' : 'Save & Send'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Modal