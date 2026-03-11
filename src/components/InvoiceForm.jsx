import "../styles/form.css"
import InvoiceCard from "./InvoiceCard"
import { calculateInvoice } from "../utils/calculateInvoice"

const InvoiceForm = ({ invoice, setInvoice, invoices, setInvoices }) => {


    const handleChange = (field, value) => {

        const updated = {
            ...invoice,
            [field]: value === "" ? "" : Number(value)
        }

        const calculated = calculateInvoice(updated, field)

        setInvoice(calculated)
    }

    const handleSubmit = (e) => {

        e.preventDefault()

        if (invoice.qty <= 0 || invoice.price <= 0) {
            alert("Quantity and Price cannot be zero")
            return
        }

        setInvoices([...invoices, invoice])

        setInvoice({
            qty: 1,
            price: 0,
            discountPercent: 0,
            discount: 0,
            taxPercent: 0,
            tax: 0,
            total: 0
        })

    }

    const clearZeroOnFocus = (e) => {
        if (e.target.value === "0") {
            e.target.value = ""
        }
    }

    return (

        <InvoiceCard>

            <h2>Create Invoice</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">

                    <div className="field">
                        <label>Quantity</label>
                        <input
                            type="number"
                            required
                            value={invoice.qty}
                            onChange={(e) => handleChange("qty", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Price</label>
                        <input
                            type="number"
                            required
                            value={invoice.price}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("price", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Discount %</label>
                        <input
                            type="number"
                            value={invoice.discountPercent}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("discountPercent", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Discount</label>
                        <input
                            type="number"
                            value={invoice.discount}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("discount", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Tax %</label>
                        <input
                            type="number"
                            value={invoice.taxPercent}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("taxPercent", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Tax</label>
                        <input
                            type="number"
                            value={invoice.tax}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("tax", e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Total</label>
                        <input
                            type="number"
                            value={invoice.total}
                            onFocus={clearZeroOnFocus}
                            onChange={(e) => handleChange("total", e.target.value)}
                        />
                    </div>

                </div>

                <button className="btn">
                    Add Invoice
                </button>

            </form>

        </InvoiceCard>

    )

}

export default InvoiceForm