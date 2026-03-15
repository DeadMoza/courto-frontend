import React, { useMemo, useState } from "react";

export default function Delete() {
  const [requestType, setRequestType] = useState("account"); // "account" | "data"
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");

  const emailTo = "courtolibya@gmail.com";
  const subject = useMemo(() => {
    return requestType === "account"
      ? "Account Deletion Request"
      : "Data Deletion Request";
  }, [requestType]);

  const body = useMemo(() => {
    const typeLine =
      requestType === "account"
        ? "Request Type: Delete Account"
        : "Request Type: Delete Data";

    return [
      typeLine,
      `Username: ${username || "(not provided)"}`,
      `Phone Number: ${phone || "(not provided)"}`,
      "",
      "Additional Details:",
      details || "(none)",
      "",
      "Note: Please ensure the phone number and username match the account.",
    ].join("\n");
  }, [requestType, username, phone, details]);

  const mailtoHref = useMemo(() => {
    const params = new URLSearchParams({
      subject,
      body,
    });
    return `mailto:${emailTo}?${params.toString()}`;
  }, [emailTo, subject, body]);

  const phoneIsValid = useMemo(() => {
    // Allows + and digits, with a reasonable minimum length
    const normalized = phone.replace(/\s+/g, "");
    return normalized.length === 0 || /^\+?\d{7,15}$/.test(normalized);
  }, [phone]);

  const canSubmit = username.trim().length > 0 && phone.trim().length > 0 && phoneIsValid;

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Request Account or Data Deletion</h2>
      <p style={styles.text}>
        If you want to delete your <strong>account</strong> or request deletion of your{" "}
        <strong>data</strong>, please send an email request.
      </p>

      <div style={styles.section}>
        <label style={styles.label}>What would you like to delete?</label>
        <div style={styles.radioRow}>
          <label style={styles.radioLabel}>
            <input
              type="radio"
              name="deletionType"
              value="account"
              checked={requestType === "account"}
              onChange={() => setRequestType("account")}
            />
            <span style={styles.radioText}>Delete Account</span>
          </label>

          <label style={styles.radioLabel}>
            <input
              type="radio"
              name="deletionType"
              value="data"
              checked={requestType === "data"}
              onChange={() => setRequestType("data")}
            />
            <span style={styles.radioText}>Delete Data</span>
          </label>
        </div>
      </div>

      <div style={styles.section}>
        <label style={styles.label} htmlFor="username">
          Username <span style={styles.req}>*</span>
        </label>
        <input
          id="username"
          style={styles.input}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          autoComplete="username"
        />
      </div>

      <div style={styles.section}>
        <label style={styles.label} htmlFor="phone">
          Phone Number <span style={styles.req}>*</span>
        </label>
        <input
          id="phone"
          style={styles.input}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+218xxxxxxxxx"
          inputMode="tel"
          autoComplete="tel"
        />
        {!phoneIsValid && (
          <div style={styles.error}>
            Please enter a valid phone number (digits only, optional leading +).
          </div>
        )}
      </div>

      <div style={styles.section}>
        <label style={styles.label} htmlFor="details">
          Additional details (optional)
        </label>
        <textarea
          id="details"
          style={{ ...styles.input, minHeight: 90, resize: "vertical" }}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us anything helpful (e.g., reason, approximate registration date, etc.)"
        />
      </div>

      <div style={styles.notice}>
        <div style={styles.noticeTitle}>Send your request to:</div>
        <div style={styles.noticeEmail}>{emailTo}</div>
        <div style={styles.noticeText}>
          Please include your <strong>phone number</strong> and <strong>username</strong> so we can
          locate the correct account.
        </div>
      </div>

      <div style={styles.actions}>
        <a
          href={mailtoHref}
          style={{
            ...styles.button,
            ...(canSubmit ? null : styles.buttonDisabled),
          }}
          onClick={(e) => {
            if (!canSubmit) e.preventDefault();
          }}
        >
          Email Request
        </a>

        <button
          type="button"
          style={styles.secondaryButton}
          onClick={() => {
            navigator.clipboard?.writeText(emailTo);
          }}
        >
          Copy Email Address
        </button>
      </div>

    </div>
  );
}

const styles = {
  card: {
    direction: 'ltr',   
    maxWidth: 640,
    margin: "0 auto",
    padding: 20,
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    color: "#111827",
  },
  title: { margin: "0 0 10px", fontSize: 22, fontWeight: 700 },
  text: { margin: "0 0 18px", fontSize: 14, lineHeight: 1.5, color: "#374151" },
  section: { marginBottom: 14 },
  label: { display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 },
  req: { color: "#b91c1c" },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 14,
    outline: "none",
  },
  radioRow: { display: "flex", gap: 16, flexWrap: "wrap" },
  radioLabel: { display: "flex", alignItems: "center", gap: 8, fontSize: 14 },
  radioText: { color: "#111827" },
  notice: {
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
  },
  noticeTitle: { fontSize: 13, fontWeight: 700, marginBottom: 4 },
  noticeEmail: { fontSize: 14, fontWeight: 700 },
  noticeText: { marginTop: 6, fontSize: 13, color: "#374151", lineHeight: 1.45 },
  actions: { display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px 14px",
    borderRadius: 10,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 700,
    border: "1px solid #111827",
    background: "#111827",
    color: "#ffffff",
  },
  buttonDisabled: {
    opacity: 0.5,
    pointerEvents: "none",
  },
  secondaryButton: {
    padding: "10px 14px",
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 700,
    border: "1px solid #d1d5db",
    background: "#ffffff",
    color: "#111827",
    cursor: "pointer",
  },
  error: { marginTop: 6, fontSize: 12, color: "#b91c1c" },
  small: { marginTop: 14, fontSize: 12, color: "#6b7280", lineHeight: 1.45 },
};
