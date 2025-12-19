import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    file: null,
  });

  const [status, setStatus] = useState("");

  // ---------------- Handle input change ----------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ---------------- Handle file upload (5MB limit) ----------------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 5 * 1024 * 1024; // 5 MB
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG, or PDF files are allowed");
      e.target.value = null;
      return;
    }

    if (file.size > maxSize) {
      alert("File size must be less than or equal to 5 MB");
      e.target.value = null;
      return;
    }

    setFormData({ ...formData, file });
  };

  // ---------------- Cancel file ----------------
  const handleFileCancel = () => {
    setFormData({ ...formData, file: null });
  };

  // ---------------- Submit form ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await emailjs.send(
        "service_5v2ya8h",   // 🔁 replace
        "template_nfn1i2d",  // 🔁 replace
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          file: formData.file,
        },
        "4oQe1Jr37HFcgF_lL"    // 🔁 replace
      );

      setStatus("Message sent successfully!");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        file: null,
      });
    } catch (error) {
      console.error(error);
      setStatus("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="contact_us">
      <div className="responsive-container-a-block container-a">
        <form className="form-box" onSubmit={handleSubmit}>
          <p className="text-blk contact-head">Get in touch</p>
          <p className="text-blk contact-subhead">
            Complete the form, and one of our team members will contact you.
          </p>

          <div className="container-a-block form-wrapper">
            <div className="responsive-container-a-block">
              {/* First Name */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">First Name</p>
                <input
                  className="input"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Last Name */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">Last Name</p>
                <input
                  className="input"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">Email</p>
                <input
                  type="email"
                  className="input"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">Phone No.</p>
                <input
                  type="tel"
                  className="input"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Message */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">Message</p>
                <textarea
                  className="textinput"
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* File Upload */}
              <div className="responsive-cell-block">
                <p className="text-blk input-title">
                  Upload File (Optional, Max 5 MB)
                </p>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleFileChange}
                />

                {formData.file && (
                  <div className="file-info">
                    <span>
                      {formData.file.name} (
                      {(formData.file.size / (1024 * 1024)).toFixed(2)} MB)
                    </span>
                    <button type="button" onClick={handleFileCancel}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </div>
        </form>

        {status && (
          <div className="status-message">
            <p>{status}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
