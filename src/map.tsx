import { useState } from "react";
import { Link } from "react-router-dom";
import { destinations as allDestinations } from "./data";
import shapes from "./map-data.json";
const destinations = allDestinations.filter((d) => d.visible);
const labels: { [key: string]: [number, number, string] } = {
  Zimbabwe: [318, 277, "ZIMBABWE"],
  "South Africa": [225, 409, "SOUTH AFRICA"],
  Botswana: [228, 334, "BOTSWANA"],
  Zambia: [275, 200, "ZAMBIA"],
  Mozambique: [413, 296, "MOZAMBIQUE"],
  Malawi: [397, 192, "MALAWI"],
  Namibia: [112, 350, "NAMIBIA"],
  Angola: [125, 170, "ANGOLA"],
  "Democratic Republic of Congo": [219, 83, "DR CONGO"],
  Tanzania: [419, 127, "TANZANIA"],
  Eswatini: [377, 370, "ESWATINI"],
  Lesotho: [311, 424, "LESOTHO"],
};
export function Coverage({ full = false }: { full?: boolean }) {
  const [selected, setSelected] = useState("Zimbabwe");
  const shown =
    destinations.find((d) => d.name === selected) ?? destinations[0];
  if (!shown) return null;
  return (
    <section className="coverage section">
      <div className="container">
        <div className="coverage-grid">
          <div>
            <span className="eyebrow light">
              BASED IN HARARE. THINKING REGIONALLY.
            </span>
            <h2>
              Connecting Zimbabwe
              <br />
              to the SADC region.
            </h2>
            <p>
              Your business doesn’t stand still. Neither should your goods.
              Explore regional destinations and start a conversation about the
              right route for your cargo.
            </p>
            <div className="country-pills" aria-label="Select a destination">
              {destinations.map((d) => (
                <button
                  key={d.name}
                  onClick={() => setSelected(d.name)}
                  className={selected === d.name ? "selected" : ""}
                  aria-pressed={selected === d.name}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <div className="coverage-selection" aria-live="polite">
              <h3>{shown.name}</h3>
              <p>
                {shown.confirmed
                  ? "Our operating base: Harare. Domestic collection and delivery arrangements are assessed per enquiry."
                  : "Regional destination for enquiry. Service availability, cities and transport corridors must be confirmed by the team before booking."}
              </p>
              <Link
                to={`/quote?service=${encodeURIComponent("Transport to " + shown.name)}`}
                className="text-link"
              >
                Enquire about this destination
              </Link>
            </div>
            {!full && (
              <Link to="/routes" className="text-link">
                Explore our regional network
              </Link>
            )}
          </div>
          <div className="map-wrap">
            <svg
              className="regional-map"
              viewBox="0 0 550 505"
              role="group"
              aria-label="Interactive Southern African destination map"
            >
              <title>
                Harare operating base and SADC destinations for enquiry
              </title>
              {shapes
                .filter((s) => destinations.some((d) => d.name === s.name))
                .map((s) => (
                  <path
                    key={s.name}
                    d={s.d}
                    role="button"
                    tabIndex={0}
                    aria-label={`${s.name}${s.name === "Zimbabwe" ? ", Harare operating base" : ", availability to be confirmed"}`}
                    aria-pressed={selected === s.name}
                    className={`${s.name === "Zimbabwe" ? "base " : ""}${selected === s.name ? "selected" : ""}`}
                    onClick={() => setSelected(s.name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected(s.name);
                      }
                    }}
                  >
                    <title>{s.name}</title>
                  </path>
                ))}
              {Object.entries(labels).map(([n, [x, y, label]]) => (
                <text
                  x={x}
                  y={y}
                  key={n}
                  className={n === "Zimbabwe" ? "base-label" : ""}
                >
                  {label}
                </text>
              ))}
              <circle className="harare" cx="337" cy="257" r="5" />
              <text x="372" y="250" className="base-label">
                Harare
              </text>
            </svg>
            <div className="map-legend">
              <span>
                <i /> Harare operating base
              </span>
              <span>
                <i /> Route confirmation required
              </span>
            </div>
          </div>
        </div>
        {full && (
          <div className="coverage-cards">
            {destinations.map((d) => (
              <article key={d.name}>
                <h3>{d.name}</h3>
                <p>
                  {d.confirmed
                    ? "Base: Harare, Zimbabwe"
                    : "Cities and corridors: to be confirmed"}
                </p>
                <p>
                  {d.active
                    ? "Enquiries open · subject to assessment"
                    : "Regional availability awaiting confirmation"}
                </p>
                <Link
                  className="text-link"
                  to={`/quote?service=${encodeURIComponent("Transport to " + d.name)}`}
                >
                  Transport enquiry
                </Link>
              </article>
            ))}
          </div>
        )}
        <p className="coverage-footnote">
          Need transportation to another destination?{" "}
          <Link to="/contact">Contact our logistics team.</Link> Map
          destinations indicate enquiry options, not confirmed operating routes.
        </p>
      </div>
    </section>
  );
}
