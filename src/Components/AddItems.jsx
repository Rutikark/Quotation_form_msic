import React, { useRef, useState } from "react";
import { Plus, Trash2, MessageSquare, Slice } from "lucide-react";
import   jsPDF from "jspdf";
import "jspdf-autotable";
import  autoTable from "jspdf-autotable";
import image from "./msic_logo.jpeg"
import html2canvas from "html2canvas"


export default function AddItems() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ item: "", quantity: "", rate: "" });
  const [gstEnabled, setGstEnabled] = useState(false);
  const [gstRate, setGstRate] = useState(18);
  const [customerName, setCustomerName] = useState("");
  const [terms, setTerms] = useState(
     `1)Prices are valid for 7 days from the date of quotation.\n2)Cables, NVR/CAMERA Adapters and Connectors does not cover under warranty.\n3) WARRANTY : Product warranty as per respective company's norms. No warranty will coverunder burning and physical damages.\n4)75% payment advance along with po.\n5)Any additional material will be costs extra.\n6)Instalation charges are additional unless specifically mentioned in quotation.`
  )

  const pdfRef = useRef()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const addItem = () => {
    if (!form.item || !form.quantity || !form.rate) return;
    if(form.quantity !== -1){
      
    }
    const quantity = parseFloat(form.quantity);
    const rate = parseFloat(form.rate);
    const amount = quantity * rate;
    setItems([...items, { ...form, amount }]);
    setForm({ item: "", quantity: "", rate: "" });
  };

  const deleteItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const totalAmount = items.reduce((sum, i) => sum + i.amount, 0);
  const gstAmount = gstEnabled ? (totalAmount * gstRate) / 100 : 0;
  const grandTotal = totalAmount + gstAmount;
  
  const generateWhatsAppMessage = () => {
if (items.length === 0) return "No items in quotation.";


 const doc = new jsPDF();
    const date = new Date().toLocaleDateString();

    // Header
    doc.setFontSize(28);
    doc.addImage(image,'JPEG', 18,10,18,16)
    doc.addFont('Times New Roman', 'Times', 'serif')
    doc.setTextColor(0,0,255)
    doc.text("Meet solution In corporation", 50, 15);
    doc.setFontSize(11);
    doc.text("RAMLINGKIND GALLI ,Belagavi, Karnataka", 50, 22);
    doc.text("Phone: +91 8147273808 | rohitkatagennavar@gmail.com", 50, 28);
    doc.line(14, 30, 195, 30);

    // Title
    doc.setFontSize(20);
    doc.addFont("times","bold")
    doc.setTextColor(0,0,0)
    doc.text("QUOTATION", 90, 40);

    // Customer & Date
    doc.setFontSize(11);
    doc.text(`Customer Name: ${customerName.charAt(0).toUpperCase()+customerName.slice(1) || "N/A"}`, 14, 50);
    doc.text(`Date: ${date}`, 160, 50);

    // Table Data
    const tableData = items.map((item, i) => [
      i + 1,
      item.item.toUpperCase(),
      item.quantity,
      item.rate,
      item.amount.toFixed(2),
    ]);

    autoTable(doc,{
      head: [["Sl No", "Item", "Qty", "Rate", "Amount"]],
      body: tableData,
      startY: 60,
      theme: "grid",
      headStyles: { fillColor: [40, 60, 140] },
    });

    // Totals
    let y = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(16)
    doc.setFont("times")
    doc.setTextColor(0,0,255)
    doc.text(`Subtotal:  ${totalAmount.toFixed(2)}`, 140, y);
    if (gstEnabled) {
      y += 6;
      doc.text(`GST (${gstRate}%): ${gstAmount.toFixed(2)}`, 140, y);
    }
    y += 6;
    doc.setFontSize(16);
    doc.text(`Grand Total:  ${grandTotal.toFixed(2)}`, 140, y);
    
    // Terms & Conditions
    y += 15;
    doc.setFont("times", "bold");
    doc.setFontSize(20)
    doc.setTextColor(0,0,0)
    doc.text("Terms & Conditions",15,y)
    doc.setFont("times", "normal");
    // doc.setFillColor(135,124,45,0)
    doc.setFontSize(12);
    const splitTerms = doc.splitTextToSize(terms, 180);
    doc.text(splitTerms, 14, y + 6);
    // Footer
    y+=50
    doc.text("Thank you for your business!", 14, y);
    y += 20;
    doc.text("Authorized Signature: ______________________", 14, y);
    y+=60
    doc.setFontSize(10)
    doc.text("If you have any questions about this price quote,please contact",65,y)
    doc.setFillColor(0,0,255)
    // y += 10;
    // doc.text("Powered by Meet Solutions",150,y)
    // Save PDF
    doc.save(`Quotation_${date}.pdf`);

return message;
};
const sendWhatsApp = () => {
const message = generateWhatsAppMessage();
const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
window.open(whatsappUrl, "_blank");
};

  const generatePDF = async () => {
    const fileName = `Quotation_${Date.now()}`;
    await html2canvas(
      pdfRef.current,
      {
        filename: fileName,
        page: { format: "A4", orientation: "portrait" },
      }
    );
  }
 
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg" id="quotation_form">
           <h2>Estimate For</h2>
              <div className='customer-info'>
                <div className="customer-details">
                   <input type="text" placeholder='Customers Name' value={customerName} onChange={(e)=>setCustomerName(e.target.value)} />
                </div>
                <div className="date-of-purch">
                  <input type="date" />
                </div>
              </div>      
    <h2 className="text-xl font-semibold mb-4">Quotation Form</h2>
      <table className="w-full border border-gray-200 item-table">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Sl. No</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Rate</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        
        <tbody className="item-table">
          {items.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center text-gray-400 p-4">
                No items added yet
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={index} className="text-center item-table">
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{item.item.charAt(0).toUpperCase()+item.item.slice(1)}</td>
                <td className="border p-2">{item.quantity}</td>
                <td className="border p-2">{item.rate}</td>
                <td className="border p-2">{item.amount.toFixed(2)}</td>
                <td className="border p-2">
                  <button
                    onClick={() => deleteItem(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
       <div className="flex justify-end mt-4 text-lg font-semibold total-amount">
        Total: ₹{totalAmount.toFixed(2)}
      </div>
      <div className="grid grid-cols-5 gap-3 mb-4 item-entry">
        <input
          type="text"
          name="item"
          value={form.item}
          onChange={handleChange}
          placeholder="Item"
          className="border rounded p-2"
          // onClick={()=>form.item.charAt(0)}
        />
        <input
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          className="border rounded p-2"
        />
        <input
          type="number"
          name="rate"
          value={form.rate}
          onChange={handleChange}
          placeholder="Rate"
          className="border rounded p-2"
        />
        <button
          onClick={addItem}
          className="bg-indigo-600 text-white rounded-lg px-4 py-2 flex items-center justify-center hover:bg-indigo-700 btn-AddItem"
        >
          <Plus size={16} className="mr-1" /> Add Item
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6 gap-4">
<div className="flex items-center gap-4">
<label className="flex items-center gap-2">
<input
type="radio"
name="gst"
checked={!gstEnabled}
onChange={() => setGstEnabled(false)}
/>
No GST
</label>
<label className="flex items-center gap-2">
<input
type="radio"
name="gst"
checked={gstEnabled}
onChange={() => setGstEnabled(true)}
/>
Apply GST
</label>
{gstEnabled && (
<input
type="number"
value={gstRate}
onChange={(e) => setGstRate(parseFloat(e.target.value) || 0)}
className="border rounded p-1 w-20"
placeholder="GST %"
/>
)}
</div>
</div>


<div className="mt-6 text-right space-y-1">
<div className="text-lg font-medium">Subtotal: ₹{totalAmount.toFixed(2)}</div>
{gstEnabled && (
<div className="text-lg font-medium text-gray-700">
GST ({gstRate}%): ₹{gstAmount.toFixed(2)}
</div>
)}
<div className="text-xl font-semibold mt-2 border-t pt-2">
Grand Total: ₹{grandTotal.toFixed(2)}
</div>
</div>
<div className="flex justify-end mt-6">
<button onClick={sendWhatsApp} 
className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700"
>
Download PDF
</button>
{/* <button onClick={generatePDF}><MessageSquare size={18} className="mr-2"/>Send Whatsapp link</button> */}
{/* <Generate_pdf/> */}
</div>
<div className="term-conditions">
  <h2>Terms & Conditions</h2>
            <textarea className="border w-full p-2 h-32"  value={terms} onChange={(e)=>setTerms(e.target.value)}/>
         </div>
    </div>
  );
}
