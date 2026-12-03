import { useState, useRef, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check,
  Copy,
  Download,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { countries, fleetCategories, settings } from "./data";
import { PageHead } from "./main";
type Payload = Record<string, string>;
const dateToday = () => new Date().toLocaleDateString("en-CA");
function Field({
  name,
  label,
  type = "text",
  required = false,
  options,
  wide = false,
  value,
  min,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  wide?: boolean;
  value?: string;
  min?: string;
}) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      {options ? (
        <select name={name} required={required} defaultValue={value || ""}>
          <option value="">Select an option</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          name={name}
          rows={4}
          required={required}
          maxLength={3000}
          defaultValue={value}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          min={min ?? (type === "number" ? "0" : undefined)}
          step={type === "number" ? "any" : undefined}
          minLength={type === "tel" ? 7 : undefined}
          pattern={type === "tel" ? "[+0-9 ()-]{7,25}" : undefined}
          title={
            type === "tel"
              ? "Use 7–25 characters: digits, +, spaces, parentheses or hyphens."
              : undefined
          }
          maxLength={type === "tel" ? 25 : type === "text" ? 200 : undefined}
          defaultValue={value}
        />
      )}
    </label>
  );
}
function download(data: Payload) {
  const text = Object.entries(data)
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
    .join("\n");
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `AB-Logistics-${data.reference}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Result({ data, sent }: { data: Payload; sent: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="form-result" role="status">
      <Check size={28} />
      <h2>{sent ? "Enquiry received." : "Your enquiry draft is ready."}</h2>
      <p>
        Reference: <strong>{data.reference}</strong>
      </p>
      <p>
        {sent
          ? "The logistics team will review your requirements. A price, vehicle or delivery date is confirmed only after assessment."
          : "Online delivery is not configured. This enquiry has not been sent to AB Logistics. Download your draft and share it through a verified company contact channel when available."}
      </p>
      <div className="button-row">
        <button className="button" onClick={() => download(data)}>
          <Download size={17} /> Download enquiry
        </button>
        <button
          className="button secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                Object.entries(data)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join("\n"),
              );
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          <Copy size={17} />
          {copied ? "Copied" : "Copy details"}
        </button>
        {settings.whatsapp && (
          <a
            className="button secondary"
            target="_blank"
            rel="noreferrer"
            href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
              Object.entries(data)
                .map(([k, v]) => `${k}: ${v}`)
                .join("\n"),
            )}`}
          >
            Send via WhatsApp
          </a>
        )}
      </div>
      <p className="caption">
        Your draft remains in this page until you leave or refresh.
      </p>
    </div>
  );
}
async function deliver(endpoint: string, payload: Payload) {
  if (!endpoint) return false;
  const url = new URL(endpoint);
  if (url.protocol !== "https:")
    throw Error("Online enquiries require a secure HTTPS endpoint.");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok)
    throw Error(
      "Your enquiry could not be delivered. Please try again or download your details.",
    );
  return true;
}
function useEnquiry(endpoint: string) {
  const [data, setData] = useState<Payload | null>(null),
    [sent, setSent] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const start = useRef(Date.now());
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form).entries()) as Payload;
    if (payload.website) return;
    if (Date.now() - start.current < 2500) {
      setError("Please review your details before continuing.");
      return;
    }
    if (
      payload.collection_date &&
      payload.delivery_date &&
      payload.delivery_date < payload.collection_date
    ) {
      setError("Preferred delivery date must be on or after collection.");
      return;
    }
    setError("");
    setBusy(true);
    payload.reference = `AB-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    delete payload.website;
    try {
      const success = await deliver(endpoint, payload);
      setSent(success);
      setData(payload);
    } catch (e) {
      setData(payload);
      setError(
        e instanceof Error ? e.message : "Unable to deliver the enquiry.",
      );
      setSent(false);
    } finally {
      setBusy(false);
    }
  }
  return { data, sent, error, busy, submit };
}
function Honeypot() {
  return (
    <label className="honeypot" aria-hidden="true">
      Website
      <input name="website" tabIndex={-1} autoComplete="off" />
    </label>
  );
}
export function Quote() {
  const [params] = useSearchParams();
  const { data, sent, error, busy, submit } = useEnquiry(
    settings.quoteEndpoint,
  );
  return (
    <>
      <PageHead
        eyebrow="REQUEST A TRANSPORT QUOTE"
        title="Tell us what’s moving."
        text="Share the details. We’ll help assess the route, the vehicle and the right transport arrangement for your cargo."
      />
      <section className="section container quote-layout">
        <aside className="quote-aside">
          <Truck size={40} />
          <h2>
            Your next move,
            <br />
            planned properly.
          </h2>
          <p>
            The more you can tell us about your consignment, the better we can
            assess your requirements.
          </p>
          <ul>
            <li>Collection & delivery locations</li>
            <li>Cargo type, weight & dimensions</li>
            <li>Preferred dates & handling needs</li>
          </ul>
          <div className="aside-note">
            <ShieldCheck />
            <p>
              No automatic prices or delivery promises. Every enquiry is
              assessed individually.
            </p>
          </div>
          <Link to="/contact" className="text-link">
            Need help with your enquiry?
          </Link>
        </aside>
        <div>
          {!settings.quoteEndpoint && (
            <div className="notice">
              <strong>Prepare your enquiry</strong>
              <p>
                Online submission is awaiting setup. You can complete this form
                and download an enquiry draft. Nothing is sent or stored on a
                server.
              </p>
            </div>
          )}
          {data ? (
            <>
              <Result data={data} sent={sent} />
              {error && (
                <p role="alert" className="error">
                  {error}
                </p>
              )}
              <button
                className="text-link"
                onClick={() => window.location.reload()}
              >
                Start a new enquiry
              </button>
            </>
          ) : (
            <form onSubmit={submit} className="enquiry-form">
              <p className="caption">Fields marked * are required.</p>
              <Honeypot />
              <fieldset>
                <legend>Your details</legend>
                <div className="form-grid">
                  <Field name="full_name" label="Full name" required />
                  <Field name="company" label="Company / organisation" />
                  <Field
                    name="email"
                    label="Email address"
                    type="email"
                    required
                  />
                  <Field
                    name="telephone"
                    label="Telephone number"
                    type="tel"
                    required
                  />
                  <Field name="whatsapp" label="WhatsApp number" type="tel" />
                  <Field
                    name="customer_type"
                    label="Customer type"
                    required
                    options={["Business", "Individual", "Organisation"]}
                  />
                </div>
              </fieldset>
              <fieldset>
                <legend>Collection details</legend>
                <div className="form-grid">
                  <Field
                    name="collection_country"
                    label="Collection country"
                    options={[...countries, "Other — specify in instructions"]}
                    required
                  />
                  <Field
                    name="collection_city"
                    label="Collection city"
                    required
                  />
                  <Field
                    name="collection_address"
                    label="Collection address"
                    required
                    wide
                  />
                  <Field
                    name="collection_date"
                    label="Preferred collection date"
                    type="date"
                    min={dateToday()}
                    required
                  />
                </div>
              </fieldset>
              <fieldset>
                <legend>Delivery details</legend>
                <div className="form-grid">
                  <Field
                    name="destination_country"
                    label="Destination country"
                    options={[...countries, "Other — specify in instructions"]}
                    required
                  />
                  <Field
                    name="destination_city"
                    label="Destination city"
                    required
                  />
                  <Field
                    name="delivery_address"
                    label="Delivery address"
                    required
                    wide
                  />
                  <Field
                    name="delivery_date"
                    label="Preferred delivery date"
                    type="date"
                    min={dateToday()}
                  />
                </div>
              </fieldset>
              <fieldset>
                <legend>About your cargo</legend>
                <div className="form-grid">
                  <Field name="goods_type" label="Type of goods" required />
                  <Field
                    name="service"
                    label="Service / industry"
                    value={params.get("service") || ""}
                  />
                  <Field
                    name="cargo_description"
                    label="Cargo description & dimensions"
                    type="textarea"
                    required
                    wide
                  />
                  <Field
                    name="weight_kg"
                    label="Estimated weight (kg)"
                    type="number"
                    required
                    min="0.01"
                  />
                  <Field
                    name="volume_m3"
                    label="Volume (m³), if known"
                    type="number"
                  />
                  <Field
                    name="packages"
                    label="Number of packages"
                    type="number"
                    min="1"
                  />
                  <Field
                    name="truck_type"
                    label="Requested truck type"
                    options={["Please advise", ...fleetCategories]}
                    value={params.get("vehicle") || "Please advise"}
                  />
                  <Field
                    name="handling"
                    label="Special handling requirements"
                    type="textarea"
                    wide
                  />
                </div>
              </fieldset>
              <fieldset>
                <legend>A few final details</legend>
                <div className="form-grid">
                  <Field
                    name="frequency"
                    label="Transport requirement"
                    options={["Once-off", "Recurring"]}
                    required
                  />
                  <Field
                    name="insurance"
                    label="Insurance requirements"
                    options={[
                      "Please discuss with me",
                      "Own cover — details to be confirmed",
                      "Request available options",
                    ]}
                  />
                  <Field
                    name="customs"
                    label="Customs documentation status"
                    options={[
                      "Not applicable — domestic transport",
                      "Ready for review",
                      "In preparation",
                      "Need guidance",
                    ]}
                  />
                  <Field
                    name="contact_method"
                    label="Preferred contact method"
                    required
                    options={["Email", "Telephone", "WhatsApp"]}
                  />
                  <Field
                    name="instructions"
                    label="Additional instructions"
                    type="textarea"
                    wide
                  />
                </div>
              </fieldset>
              <label className="consent">
                <input type="checkbox" required />
                <span>
                  I have reviewed the <Link to="/privacy">privacy policy</Link>{" "}
                  and understand that dates, rates and availability require
                  confirmation.
                </span>
              </label>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button disabled={busy} className="button" type="submit">
                {busy
                  ? "Sending enquiry…"
                  : settings.quoteEndpoint
                    ? "Submit transport enquiry"
                    : "Prepare enquiry draft"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
export function ContactForm() {
  const { data, sent, error, busy, submit } = useEnquiry(
    settings.contactEndpoint,
  );
  return (
    <div className="contact-form">
      <span className="eyebrow">SEND AN ENQUIRY</span>
      <h2>How can we help?</h2>
      {data ? (
        <Result data={data} sent={sent} />
      ) : (
        <form onSubmit={submit}>
          <Honeypot />
          <div className="form-grid">
            <Field name="full_name" label="Full name" required />
            <Field name="company" label="Company name" />
            <Field name="email" label="Email address" type="email" required />
            <Field name="telephone" label="Telephone number" type="tel" />
            <Field name="subject" label="Subject" required wide />
            <Field
              name="message"
              label="Message"
              type="textarea"
              required
              wide
            />
          </div>
          <label className="consent">
            <input type="checkbox" required />
            <span>
              I have read the <Link to="/privacy">privacy policy</Link>.
            </span>
          </label>
          <p className="caption">
            {settings.contactEndpoint
              ? "Your enquiry will be sent to the logistics team."
              : "Online sending is awaiting setup. Prepare a downloadable draft to share through a verified contact channel."}
          </p>
          <button className="button" disabled={busy}>
            {busy
              ? "Sending…"
              : settings.contactEndpoint
                ? "Send enquiry"
                : "Prepare enquiry draft"}
          </button>
        </form>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
type Shipment = {
  reference: string;
  collection: string;
  destination: string;
  status: string;
  lastUpdated: string;
  events?: { status: string; date: string }[];
};
export function Tracking() {
  const [ref, setRef] = useState(""),
    [result, setResult] = useState<Shipment | null>(null),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  async function track(e: FormEvent) {
    e.preventDefault();
    setResult(null);
    if (!settings.trackingEndpoint) {
      setMessage(
        `Live tracking is not connected. Please contact the logistics team with reference ${ref.trim()} for a verified shipment update.`,
      );
      return;
    }
    setBusy(true);
    try {
      const url = new URL(settings.trackingEndpoint);
      if (url.protocol !== "https:")
        throw Error("Tracking service is unavailable.");
      url.searchParams.set("reference", ref.trim());
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok)
        throw Error(
          "No verified shipment update is available. Contact the logistics team with your reference.",
        );
      const d = (await response.json()) as Shipment;
      if (!d.reference || !d.status || !d.lastUpdated)
        throw Error(
          "Tracking details are incomplete. Please contact the team.",
        );
      setResult(d);
      setMessage("");
    } catch (e) {
      setMessage(
        e instanceof Error
          ? e.message
          : "Tracking is unavailable. Please contact the team.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHead
        eyebrow="CARGO TRACKING"
        title="Stay connected to your cargo."
        text="Have a consignment reference? Request the latest verified information about your shipment."
      />
      <section className="container section tracking">
        <Package size={46} />
        <h2>Track a shipment</h2>
        <form onSubmit={track}>
          <label htmlFor="tracking-reference">
            Consignment / tracking reference
          </label>
          <div className="tracking-input">
            <input
              id="tracking-reference"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              required
              pattern="[A-Za-z0-9 -]{3,80}"
              maxLength={80}
              placeholder="Enter your reference"
            />
            <button className="button" disabled={busy}>
              {busy ? "Checking…" : "Check reference"}
            </button>
          </div>
        </form>
        <p className="caption">
          Live tracking is{" "}
          {settings.trackingEndpoint
            ? "connected to the configured shipment service."
            : "not yet connected. No live GPS or shipment status is displayed."}
        </p>
        {message && (
          <div className="notice" role="status">
            {message}
            <p>
              <Link to="/contact" className="text-link">
                Contact our logistics team
              </Link>
            </p>
          </div>
        )}
        {result && (
          <div role="status" className="tracking-result">
            <h3>{result.reference}</h3>
            <p>
              {result.collection} — {result.destination}
            </p>
            <strong>{result.status}</strong>
            <p>Last verified update: {result.lastUpdated}</p>
            {result.events?.map((event, i) => (
              <p key={i}>
                {event.status} · {event.date}
              </p>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
