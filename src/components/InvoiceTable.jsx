import { calculateInvoice } from "../utils/calculateInvoice"

const InvoiceTable = ({ invoices, setInvoices }) => {

 const updateInvoice = (index, field, value) => {

  const updatedInvoices = [...invoices]

  const updated = {
    ...updatedInvoices[index],
    [field]: value === "" ? "" : Number(value)
  }

  const calculated = calculateInvoice(updated, field)

  updatedInvoices[index] = calculated

  setInvoices(updatedInvoices)
}

  return (

    <table className="invoice-table">

      <thead>
        <tr>
          <th>Qty</th>
          <th>Price</th>
          <th>Discount %</th>
          <th>Discount</th>
          <th>Tax %</th>
          <th>Tax</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>

        {invoices.map((inv, index) => (

          <tr key={index}>

            <td>
              <input
                value={inv.qty}
                onChange={(e) =>
                  updateInvoice(index, "qty", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.price}
                onChange={(e) =>
                  updateInvoice(index, "price", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.discountPercent}
                onChange={(e) =>
                  updateInvoice(index, "discountPercent", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.discount}
                onChange={(e) =>
                  updateInvoice(index, "discount", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.taxPercent}
                onChange={(e) =>
                  updateInvoice(index, "taxPercent", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.tax}
                onChange={(e) =>
                  updateInvoice(index, "tax", e.target.value)
                }
              />
            </td>

            <td>
              <input
                value={inv.total}
                onChange={(e) =>
                  updateInvoice(index, "total", e.target.value)
                }
              />
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  )
}

export default InvoiceTable