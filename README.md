# React Invoice Management Application

## Overview

This project is a **simple invoicing web application built with ReactJS**.
It allows users to create invoices, automatically calculate dependent fields, and edit invoice entries directly in a table.

The application demonstrates **React state management, controlled components, dynamic calculations, and inline editing** while following the constraints of the assignment such as using **a maximum of three React states**.

The main goal of the project is to ensure that **all invoice fields remain interconnected**, meaning that any change in one field automatically updates the dependent values.

---

# Features

## 1. Invoice Creation Form

The application provides a structured form where users can create new invoices.
Users can enter quantity, price, discounts, and tax details to generate a calculated invoice.
The form uses controlled inputs to ensure all entered data remains synchronized with the application state.

---

## 2. Seven Invoice Fields

The invoice form contains the following required fields:

* Quantity (Qty)
* Price
* Discount Percentage
* Discount Amount
* Tax Percentage
* Tax Amount
* Total Price

All these fields are visible and editable in the form as required in the assignment.

---

## 3. Fully Editable Fields

Every field in the invoice form is editable, including the calculated fields.
Users can directly modify percentage-based values or amount-based values such as Discount or Tax.
The system automatically recalculates the dependent fields when a user modifies any value.

---

## 4. Dynamic Dependency Calculation

All invoice fields are interconnected through dynamic calculations.
For example, changing the **Quantity or Price** automatically updates Discount, Tax, and Total values.
Similarly, modifying **Discount Amount automatically recalculates Discount Percentage**, and modifying **Tax Amount recalculates Tax Percentage**.

This ensures that the invoice always remains mathematically consistent.

---

## 5. Automatic Invoice Calculations

The application performs real-time invoice calculations using the following logic:

* Subtotal = Quantity × Price
* Discount = Subtotal × Discount %
* Price After Discount = Subtotal − Discount
* Tax = Price After Discount × Tax %
* Total Price = Price After Discount + Tax

All values are recalculated automatically whenever any field is modified.

---

## 6. Add Invoice to Grid

After entering the invoice details, users can submit the form to add the invoice to the invoice table.
Each new invoice appears as a new row in the grid, displaying all invoice fields and calculated values.

This allows users to manage multiple invoices easily.

---

## 7. Inline Editing in Invoice Table

All rows in the invoice grid support **inline editing**.
Users can directly edit values inside the table cells without reopening the form.
When any value is changed inside the table, the dependent values are recalculated instantly.

This mimics the behavior of real invoicing software.

---

# Additional Enhancements (Beyond Assignment Requirements)

## 1. Input Validation

The form includes validation to ensure that critical fields such as **Quantity and Price must be greater than zero** before an invoice can be added.
This prevents invalid invoices from being created and improves the reliability of the application.

---

## 2. Improved User Input Experience

The inputs are designed to provide a better typing experience.
When users click inside an input field that contains `0`, the value is cleared automatically so users can type new values easily without dealing with leading zeros.

---

## 3. Decimal Rounding

All calculated values such as Discount, Tax, and Total are rounded to two decimal places.
This ensures the numbers appear clean and consistent, similar to real-world invoicing or accounting systems.

---

## 4. Clean UI Layout

The invoice form is organized inside a card layout with a grid-based input arrangement.
Labels and inputs are structured clearly so users can easily understand which values they are editing.

---

## 5. Reusable Calculation Logic

All invoice calculations are handled through a reusable utility function.
This ensures that both the **invoice form and the table editing logic use the same calculation rules**, maintaining consistent results across the application.

---

# State Management

The application follows the assignment constraint of using **no more than three React states**.

Only two states are used:

* **invoice** – stores the current invoice being edited or created
* **invoices** – stores the list of all created invoices

This keeps the state management simple and efficient.

---

# Technologies Used

* ReactJS
* Vite
* JavaScript (ES6+)
* CSS

---

# Project Structure

```
src
 ├── components
 │     ├── InvoiceForm.jsx
 │     ├── InvoiceTable.jsx
 │     └── InvoiceCard.jsx
 │
 ├── utils
 │     └── calculateInvoice.js
 │
 ├── styles
 │     └── form.css
 │
 ├── App.jsx
 └── main.jsx
```

# Conclusion

This project demonstrates how React can be used to build a dynamic invoicing system with **real-time calculations, editable fields, and efficient state management**.
It focuses on creating a user-friendly interface while maintaining consistent data calculations across the application.
