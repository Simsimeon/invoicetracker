This project is a Invoice Management Application built with modern web technologies to provide a professional, seamless experience for tracking business transactions.

Core Technologies
Frontend: React with Vite for a lightning-fast development and build environment.
Styling: Tailwind CSS for a sleek, responsive design with support for Dark Mode.
State Management: Zustand with persistence, ensuring your data remains available even after page refreshes.
Routing: React Router for smooth navigation between the dashboard and detail views.
Icons: Lucide React for clean, modern iconography.
 Key Features
Initialization: A 3-second custom-animated Splash Screen provides a premium feel upon launch.
Invoice Dashboard: View, filter (by status), and manage all your invoices in one centered, responsive list.
Detailed Tracking: Full-page views for individual invoices including sender/client addresses, itemized breakdown tables, and payment due dates.
Live CRUD Operations:
Create new invoices with automatic ID generation.
Edit existing records via a comprehensive slide-out modal.
Delete with safety confirmation dialogs.
Instantly mark pending invoices as "Paid."
Responsive Design: Tailored layouts for both Desktop and Mobile, featuring a fixed bottom action bar for small screens.
Persistent Theme: Seamless switching between light and dark modes based on user preference.
 Project Structure
/src/page: Contains 

Invoice.jsx
 (Dashboard) and 

InvoiceDetail.jsx
.
/src/component: Core UI components like Invoicelist, InvoiceForm, and ConfirmDelete.
/src/layout: App-wide wrapper with the global Header.
/src/store: Centralized Zustand store for state logic.
/src/service: Business logic utilities (e.g., ID generation).
