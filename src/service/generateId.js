const generateInvoiceId = (prefix = "RT") => {
    const randomChars = Math.random().toString(36).substring(2, 4).toUpperCase();
    const randomDigits = Math.floor(1000 + Math.random() * 9000); // Ensures 4 digits
    return `${prefix}${randomDigits}`;
};

export default generateInvoiceId;