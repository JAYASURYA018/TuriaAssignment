import React, { useState } from "react";
import { verifyGst } from "../api/gstApi";
import { saveClient } from "../api/clientApi";

export default function AddClient() {
  console.log("[frontend] AddClient mounted");

  // form fields
  const [businessEntity, setBusinessEntity] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [gstin, setGstin] = useState("");
  const [state, setState] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [gstRegDate, setGstRegDate] = useState("");

  const [loadingVerify, setLoadingVerify] = useState(false);
  const [saving, setSaving] = useState(false);

  function validateRequired() {
    if (!businessName.trim()) { alert("Business Name is required"); return false; }
    if (!contactName.trim()) { alert("Contact Name is required"); return false; }
    if (!gstin.trim()) { alert("GSTIN is required"); return false; }
    if (!state.trim()) { alert("State is required"); return false; }
    return true;
  }

  function validateGstinFormat(g) {
    // standard GSTIN regex (simple)
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
    return gstRegex.test(g);
  }

  async function onVerifyClick() {
    console.log("[frontend] Verify clicked for:", gstin);
    if (!gstin) { alert("Enter GSTIN"); return; }
    if (!validateGstinFormat(gstin)) { alert("GSTIN format invalid"); return; }

    setLoadingVerify(true);
    const res = await verifyGst(gstin);
    setLoadingVerify(false);

    if (res.success) {
      // expected: res.data contains legalName,address,state,pincode
      const d = res.data || {};
      console.log("[frontend] Autofill with:", d);
      setBusinessName(d.legalName || "");
      setAddress(d.address || "");
      setState(d.state || "");
      setPincode(d.pincode || "");
      alert("GST verified / data autofilled");
    } else {
      console.log("[frontend] GST verify failed:", res);
      alert("GST verify failed: " + (res.error || res.message || "unknown"));
    }
  }

  async function onSaveClick() {
    console.log("[frontend] Save clicked");
    if (!validateRequired()) return;

    const clientToSave = {
      businessEntity, businessName, contactName, contactNumber,
      email, currency, gstin, state, address, pincode, gstRegDate
    };

    setSaving(true);
    const res = await saveClient(clientToSave);
    setSaving(false);

    if (res.success) {
      console.log("[frontend] client saved id:", res.client?._id || res.clientId);
      alert("Saved successfully");
      // optionally clear or redirect
    } else {
      console.log("[frontend] save failed:", res);
      alert("Save failed: " + (res.error || "unknown"));
    }
  }

  function onCancelClick() {
    console.log("[frontend] Cancel clicked - clearing form");
    setBusinessEntity(""); setBusinessName(""); setContactName(""); setContactNumber("");
    setEmail(""); setCurrency("INR"); setGstin(""); setState(""); setAddress(""); setPincode(""); setGstRegDate("");
  }

  return (
    <div className="page">
      <h1>Add Client</h1>

      <div className="form-row">
        <label>Business Entity</label>
        <select value={businessEntity} onChange={e => { setBusinessEntity(e.target.value); console.log("businessEntity", e.target.value); }}>
          <option value="">Select</option>
          <option value="Private Ltd">Private Ltd</option>
          <option value="Sole Proprietorship">Sole Proprietorship</option>
          <option value="Partnership">Partnership</option>
        </select>

        <label>Business Name *</label>
        <input value={businessName} onChange={e => { setBusinessName(e.target.value); console.log("businessName", e.target.value); }} />
      </div>

      <div className="form-row">
        <label>Contact Name *</label>
        <input value={contactName} onChange={e => { setContactName(e.target.value); console.log("contactName", e.target.value); }} />

        <label>Contact Number</label>
        <input value={contactNumber} onChange={e => { setContactNumber(e.target.value); console.log("contactNumber", e.target.value); }} />
      </div>

      <div className="form-row">
        <label>Email ID</label>
        <input value={email} onChange={e => { setEmail(e.target.value); console.log("email", e.target.value); }} />

        <label>Currency</label>
        <select value={currency} onChange={e => { setCurrency(e.target.value); console.log("currency", e.target.value); }}>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
        </select>
      </div>

      <h3>GST</h3>
      <div className="form-row">
        <label>GSTIN *</label>
        <input value={gstin} onChange={e => setGstin(e.target.value.toUpperCase())} placeholder="29AAAAA0000A1Z1" />
        <button onClick={onVerifyClick} disabled={loadingVerify}>{loadingVerify ? "Verifying..." : "Verify"}</button>
      </div>

      <div className="form-row">
        <label>Address</label>
        <input value={address} onChange={e => setAddress(e.target.value)} />

        <label>State *</label>
        <input value={state} onChange={e => setState(e.target.value)} />
      </div>

      <div className="form-row">
        <label>Pincode</label>
        <input value={pincode} onChange={e => setPincode(e.target.value)} />

        <label>GST Registration Date</label>
        <input type="date" value={gstRegDate} onChange={e => setGstRegDate(e.target.value)} />
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={onSaveClick} disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        <button onClick={onCancelClick} style={{ marginLeft: 8 }}>Cancel</button>
      </div>
    </div>
  );
}
