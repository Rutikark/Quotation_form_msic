import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import { storage } from "./firebaseConfig"; // <- your Firebase setup

const QuotationForm = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ item: "", quantity: "", unit: "", rate: "" });
  const [gstApplicable, setGstApplicable] = useState(false);
  const [gstPercent, setGstPercent] = useState(18);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [terms, setTerms] = useState(
    `1. Prices valid for 7 days.\n2. 50% advance, balance on delivery.\n3. Delivery within 7–10 working days.\n4. Warranty as per manufacturer.\n5. Goods once sold will not be returned.`
  );

  const pdfRef = useRef();

  const addItem = () => {
    if (form.item && form.quantity && form.rate) {
      const amount = form.quantity * form.rate;
      setItems([...items, { ...form, amount }]);
      setForm({ item: "", quantity: "", unit: "", rate: "" });
    }
  };

  const subtotal = items.reduce((a, b) => a + b.amount, 0);
  const gstAmount = gstApplicable ? (subtotal * gstPercent) / 100 : 0;
  const grandTotal = subtotal + gstAmount;

  const generateAndSend = async () => {
    const element = pdfRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    const pdfBlob = pdf.output("blob");

    const fileName = `Quotation_${customerName || "Customer"}_${Date.now()}.pdf`;
    const fileRef = ref(storage, `quotations/${fileName}`);

    // Upload to Firebase
    await uploadBytes(fileRef, pdfBlob);
    const pdfURL = await getDownloadURL(fileRef);

    // WhatsApp message with link
    const message = encodeURIComponent(
      `Hello ${customerName},\nHere is your quotation from TechVision CCTV Solutions.\n\nDownload PDF: ${pdfURL}\n\nTotal: ₹${grandTotal.toFixed(
        2
      )}\nThank you!`
    );
    const phone = customerPhone.replace(/\D/g, "");
    const waLink = `https://wa.me/${phone}?text=${message}`;
    window.open(waLink, "_blank");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto font-sans">
      <h2 className="text-2xl font-bold mb-4 text-center">Quotation Form</h2>

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Customer Name"
          className="border p-2 flex-1"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Customer Phone (e.g., 919876543210)"
          className="border p-2 flex-1"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
        />
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Item"
          className="border p-2 flex-1"
          value={form.item}
          onChange={(e) => setForm({ ...form, item: e.target.value })}
        />
        <input
          type="number"
          placeholder="Qty"
          className="border p-2 w-20"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <input
          type="text"
          placeholder="Unit"
          className="border p-2 w-20"
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
        />
        <input
          type="number"
          placeholder="Rate"
          className="border p-2 w-24"
          value={form.rate}
          onChange={(e) => setForm({ ...form, rate: e.target.value })}
        />
        <button
          onClick={addItem}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Item
        </button>
      </div>

      <div ref={pdfRef} className="bg-white p-6 border rounded shadow-md">
        <h3 className="text-lg font-bold mb-2 text-center">
          TechVision CCTV Solutions
        </h3>
        <p>
          <strong>Customer:</strong> {customerName || "—"} <br />
          <strong>Date:</strong> {new Date().toLocaleDateString()}
        </p>

        <table className="w-full border-collapse border text-sm mt-2">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Sl No</th>
              <th className="border p-2">Item</th>
              <th className="border p-2">Qty</th>
              <th className="border p-2">Unit</th>
              <th className="border p-2">Rate (₹)</th>
              <th className="border p-2">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td className="border p-2 text-center">{i + 1}</td>
                <td className="border p-2">{it.item}</td>
                <td className="border p-2 text-center">{it.quantity}</td>
                <td className="border p-2 text-center">{it.unit}</td>
                <td className="border p-2 text-center">{it.rate}</td>
                <td className="border p-2 text-right">{it.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-right mt-4">
          <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
          {gstApplicable && (
            <p>
              GST ({gstPercent}%): ₹{gstAmount.toFixed(2)}
            </p>
          )}
          <p className="font-bold">Grand Total: ₹{grandTotal.toFixed(2)}</p>
        </div>

        <div className="mt-6">
          <h4 className="font-semibold mb-1">Terms & Conditions:</h4>
          <pre className="text-sm whitespace-pre-wrap">{terms}</pre>
        </div>

        <div className="text-right mt-8">
          <p>Authorized Signature</p>
          <p className="text-xs mt-1">TechVision CCTV Solutions</p>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={generateAndSend}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Generate PDF & Send on WhatsApp
        </button>
      </div>
    </div>
  );
};

export default QuotationForm;
