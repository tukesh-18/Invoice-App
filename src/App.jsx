import { useState } from "react"
import InvoiceForm from "./components/InvoiceForm"
import InvoiceTable from "./components/InvoiceTable"

function App() {

  const [invoice, setInvoice] = useState({
    qty: 1,
    price: 0,
    discountPercent: 0,
    discount: 0,
    taxPercent: 0,
    tax: 0,
    total: 0
  })

  const [invoices, setInvoices] = useState([])

  return (
    <div style={{ padding: "40px" }}>
      <h1>Invoice Manager</h1>

      <InvoiceForm
        invoice={invoice}
        setInvoice={setInvoice}
        invoices={invoices}
        setInvoices={setInvoices}
      />

      <InvoiceTable
        invoices={invoices}
        setInvoices={setInvoices}
      />

    </div>
  )
}

export default App