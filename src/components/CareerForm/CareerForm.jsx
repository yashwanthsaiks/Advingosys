import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./CareerForm.css";

const CareerForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    resume: null,
  });

  const [status, setStatus] = useState("");

  // ------------------ Handle text inputs ------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ------------------ Handle file upload (5MB limit) ------------------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 5 * 1024 * 1024; // 5 MB
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, DOC, and DOCX files are allowed");
      e.target.value = null;
      return;
    }

    if (file.size > maxSize) {
      alert("File size must be less than or equal to 5 MB");
      e.target.value = null;
      return;
    }

    setFormData({
      ...formData,
      resume: file,
    });
  };

  // ------------------ Cancel file ------------------
  const handleFileCancel = () => {
    setFormData({
      ...formData,
      resume: null,
    });
  };

  // ------------------ Submit form ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      await emailjs.send(
        "service_w8f6inh",   // 🔁 replace
        "template_0ndakvh",  // 🔁 replace
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          resume: formData.resume,
        },
        "4oQe1Jr37HFcgF_lL"    // 🔁 replace
      );

      setStatus("Application submitted successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        resume: null,
      });
    } catch (error) {
      console.error(error);
      setStatus("Failed to submit application. Please try again.");
    }
  };

  return (
    <div className="lateral-hiring-container">
      <div className="lateral-hiring-box">
        <h2 className="form-title"> Hiring Application</h2>
        <p className="form-subtitle">
          Fill in the details below and upload your resume.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label>Upload Resume (Max 5 MB)</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              required={!formData.resume}
            />

            {formData.resume && (
              <div className="file-info">
                <span>
                  {formData.resume.name} (
                  {(formData.resume.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
                <button type="button" onClick={handleFileCancel}>
                  Cancel
                </button>
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Submit Application
          </button>
        </form>

        {status && <div className="status-message">{status}</div>}
      </div>
    </div>
  );
};

export default CareerForm;
