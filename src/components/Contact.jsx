import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Check, 
  Copy, 
  AlertCircle, 
  CheckCircle2 
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import "../styles/Contact.css";

export default function Contact() {
  const { email, phone, location } = portfolioData.personalInfo;
  
  // State for Clipboard copy feedback
  const [copiedType, setCopiedType] = useState(null); // 'email' or 'phone' or null

  // Form States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormStatus("sending");
    
    // Simulate API integration (mock database or email sender response)
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-title-container">
        <span className="section-subtitle">Reach Out</span>
        <h2 className="section-title">Contact Me</h2>
      </div>

      <div className="contact-grid section-container">
        {/* Left Column: Direct coordinates cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="contact-info-column"
        >
          <div className="glass-card contact-info-card">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-subtitle">
              Have an exciting project or want to collaborate? Drop me a line!
            </p>

            <div className="contact-methods">
              {/* Email Method */}
              <div className="contact-method-item">
                <div className="method-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div className="method-details">
                  <span className="method-label">Email</span>
                  <a href={`mailto:${email}`} className="method-value">
                    {email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(email, "email")}
                  className="method-copy-btn"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copiedType === "email" ? (
                    <Check size={16} className="copied-icon" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Phone Method */}
              <div className="contact-method-item">
                <div className="method-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div className="method-details">
                  <span className="method-label">Phone</span>
                  <a href={`tel:${phone}`} className="method-value">
                    {phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(phone, "phone")}
                  className="method-copy-btn"
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedType === "phone" ? (
                    <Check size={16} className="copied-icon" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Location Method */}
              <div className="contact-method-item">
                <div className="method-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div className="method-details">
                  <span className="method-label">Location</span>
                  <span className="method-value-static">{location}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Sleek glass contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="contact-form-column"
        >
          <div className="glass-card form-container-card">
            <AnimatePresence mode="wait">
              {formStatus === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="form-success-overlay"
                >
                  <CheckCircle2 size={64} className="success-lottie-icon" />
                  <h3 className="success-header">Message Sent!</h3>
                  <p className="success-desc">
                    Thank you for reaching out, Chennakesavulu. Your message has been received. I will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus("idle")}
                    className="btn btn-primary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="contact-form"
                  noValidate
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`form-input ${errors.name ? "error-border" : ""}`}
                        placeholder="Your Name"
                      />
                      {errors.name && (
                        <span className="error-message">
                          <AlertCircle size={12} />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`form-input ${errors.email ? "error-border" : ""}`}
                        placeholder="yourname@gmail.com"
                      />
                      {errors.email && (
                        <span className="error-message">
                          <AlertCircle size={12} />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`form-input ${errors.subject ? "error-border" : ""}`}
                      placeholder="Project Inquiries / Collaboration"
                    />
                    {errors.subject && (
                      <span className="error-message">
                        <AlertCircle size={12} />
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`form-input form-textarea ${errors.message ? "error-border" : ""}`}
                      placeholder="Write your message here..."
                    ></textarea>
                    {errors.message && (
                      <span className="error-message">
                        <AlertCircle size={12} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="btn btn-primary form-submit-btn"
                  >
                    {formStatus === "sending" ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
