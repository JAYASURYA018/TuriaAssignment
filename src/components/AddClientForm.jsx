import { useState } from "react";
import { verifyGst } from "../api/gstApi";
import { saveClient } from "../api/clientApi";

function AddClientForm() {
  const [form, setForm] = useState({
    businessEntity: "",
    businessName: "",
    contactName: "",
    contactNumber: "",
    email: "",
    currency: "INR",
    gstin: "",
    state: "",
    address: "",
    pincode: "",
    gstRegDate: ""
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleVerify() {
    if (!form.gstin) {
      alert("Enter GSTIN first");
      return;
    }

    console.log("Verifying GST:", form.gstin);

    setLoading(true);
    const res = await verifyGst(form.gstin);
    setLoading(false);

    if (res.success) {
      console.log("GST verified successfully:", res.data);

      setForm({
        ...form,
        businessName: res.data.legalName || "",
        address: res.data.address || "",
        state: res.data.state || ""
      });
    } else {
      alert("Invalid GST or API error");
    }
  }

  async function handleSave() {
    console.log("Validating before save...");

    if (!form.businessName || !form.contactName || !form.gstin || !form.state) {
      alert("Please fill mandatory fields");
      return;
    }

    const res = await saveClient(form);

    if (res.success) {
      alert("Client saved successfully");
      console.log("Client saved:", res.client);
    } else {
      alert("Failed to save client");
    }
  }

  return (
    <div className="form-box">

      <div className="field-row">
        <label>Business Entity</label>
        <select name="businessEntity" value={form.businessEntity} onChange={handleChange}>
          <option value="">Select</option>
          <option value="individual">Individual</option>
          <option value="company">Company</option>
          <option value="partnership">Partnership</option>
        </select>
      </div>

      <div className="field-row">
        <label>Business Name *</label>
        <input name="businessName" value={form.businessName} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Contact Name *</label>
        <input name="contactName" value={form.contactName} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Contact Number</label>
        <input name="contactNumber" value={form.contactNumber} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Email ID</label>
        <input name="email" value={form.email} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Currency</label>
        <select name="currency" value={form.currency} onChange={handleChange}>
          <option value="INR">Rupees INR ₹</option>
          <option value="USD">USD $</option>
        </select>
      </div>

      <div className="gst-row">
        <div className="field-row flex-grow">
          <label>GSTIN *</label>
          <input name="gstin" value={form.gstin} onChange={handleChange} />
        </div>

        <button className="verify-btn" onClick={handleVerify}>
          {loading ? "Verifying..." : "Verify"}
        </button>
      </div>

      <div className="field-row">
        <label>State *</label>
        <input name="state" value={form.state} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Address</label>
        <input name="address" value={form.address} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>Pincode</label>
        <input name="pincode" value={form.pincode} onChange={handleChange} />
      </div>

      <div className="field-row">
        <label>GST Registration Date</label>
        <input type="date" name="gstRegDate" value={form.gstRegDate} onChange={handleChange} />
      </div>

      <div className="btn-row">
        <button className="save-btn" onClick={handleSave}>Save</button>
        <button className="cancel-btn">Cancel</button>
      </div>

    </div>
  );
}

export default AddClientForm;
