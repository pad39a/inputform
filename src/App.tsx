import { FormEvent, ReactNode, useState } from "react";

function Icon({
  children,
  className = "h-5 w-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const UserIcon = () => (
  <Icon>
    <path d="M20 21a8 8 0 0 0-16 0" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

const BriefcaseIcon = () => (
  <Icon>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
  </Icon>
);

const ArrowIcon = ({ back = false }: { back?: boolean }) => (
  <Icon className={`h-4 w-4 ${back ? "rotate-180" : ""}`}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const CheckIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <Icon className={className}>
    <path d="m5 12 4 4L19 6" />
  </Icon>
);

const LockIcon = () => (
  <Icon className="h-3.5 w-3.5">
    <rect x="5" y="10" width="14" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Icon>
);

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
};

function Field({ id, label, required, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[13px] font-semibold text-slate-700"
      >
        {label}
        {required && <span className="ml-1 text-[#7367f0]">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[14px] text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#7367f0] focus:ring-4 focus:ring-[#7367f0]/10";

const states = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Costa Rica",
  "Côte d’Ivoire",
  "Croatia",
  "Cyprus",
  "Czechia",
  "Democratic Republic of the Congo",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Republic of the Congo",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "São Tomé and Príncipe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Türkiye",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
];

export default function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] p-3 text-slate-900 sm:p-6 lg:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1240px] overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_24px_80px_rgba(32,38,66,0.08)] lg:min-h-[calc(100vh-4rem)]">
        <aside className="relative hidden w-[330px] flex-col overflow-hidden bg-[#29245b] p-10 text-white lg:flex">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[48px] border-white/[0.035]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#7367f0]/20 blur-2xl" />

          <div className="relative flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#7367f0] shadow-lg shadow-black/15">
              <div className="h-4 w-4 rotate-45 rounded-[4px] border-[3px] border-white" />
            </div>
            <div>
              <p className="text-[17px] font-bold tracking-tight">Clarity</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-200">
                Advisory
              </p>
            </div>
          </div>

          <div className="relative mt-20">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-indigo-300">
              Company Input Form
            </p>
            <h1 className="text-[30px] font-semibold leading-[1.2] tracking-[-0.03em]">
              Create a company profile connected to your product or service
            </h1>
          </div>

          <ol className="relative mt-14 space-y-1">
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition ${
                    step === 1
                      ? "border-white bg-white text-[#29245b]"
                      : "border-[#7367f0] bg-[#7367f0] text-white"
                  }`}
                >
                  {step > 1 ? <CheckIcon /> : "1"}
                </span>
                <span className="h-11 w-px bg-indigo-300/25" />
              </div>
              <div className="pt-1">
                <p className="text-[14px] font-semibold">Company details</p>
                <p className="mt-1 text-xs text-indigo-200/60">
                  Manufacturer and location
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-sm font-bold transition ${
                  step === 2
                    ? "border-white bg-white text-[#29245b]"
                    : "border-indigo-200/25 text-indigo-200/50"
                }`}
              >
                2
              </span>
              <div className="pt-1">
                <p
                  className={`text-[14px] font-semibold ${
                    step === 2 ? "text-white" : "text-indigo-100/45"
                  }`}
                >
                  Profile details
                </p>
                <p className="mt-1 text-xs text-indigo-200/40">
                  Capabilities and brand story
                </p>
              </div>
            </li>
          </ol>

          <div className="relative mt-auto border-t border-white/10 pt-6">
            <p className="text-xs leading-5 text-indigo-100/50">
              Need help?{" "}
              <a className="font-semibold text-white hover:underline" href="mailto:support@clarity.co">
                Contact our team
              </a>
            </p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-10 lg:px-14">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#7367f0]">
                <div className="h-3.5 w-3.5 rotate-45 rounded-[3px] border-[3px] border-white" />
              </div>
              <span className="font-bold text-[#29245b]">Clarity</span>
            </div>
            <div className="hidden items-center gap-2 text-xs font-medium text-slate-400 lg:flex">
              <LockIcon />
              Your information is secure
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500">
                Step {step} of 2
              </span>
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#7367f0] transition-all duration-300"
                  style={{ width: step === 1 ? "50%" : "100%" }}
                />
              </div>
            </div>
          </header>

          <div className="flex flex-1 justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-14">
            <div className="w-full max-w-[700px]">
              {submitted ? (
                <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckIcon className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold tracking-tight">
                    You&apos;re all set
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Thanks for sharing your details. Your client profile has
                    been created successfully.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                    }}
                    className="mt-8 rounded-xl bg-[#29245b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#35306c]"
                  >
                    Add another client
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#f0efff] text-[#7367f0]">
                      {step === 1 ? <UserIcon /> : <BriefcaseIcon />}
                    </div>
                    <h2 className="text-[27px] font-bold tracking-[-0.025em] text-[#25233a]">
                      {step === 1 ? "Company details" : "Profile details"}
                    </h2>
                    <p className="mt-2 text-[14px] text-slate-500">
                      {step === 1
                        ? "Add the manufacturer’s core contact and location information."
                        : "Complete the company’s capabilities and public profile."}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    {step === 1 ? (
                      <div className="space-y-6">
                        <Field id="manufacturer" label="Manufacturer" required>
                          <input
                            className={inputClass}
                            id="manufacturer"
                            name="manufacturer"
                            placeholder="e.g. Northstar Manufacturing"
                            required
                          />
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="website_url" label="Website URL" required>
                            <input
                              className={inputClass}
                              id="website_url"
                              name="website_url"
                              type="url"
                              placeholder="https://example.com"
                              required
                            />
                          </Field>
                          <Field id="usa_phone" label="USA phone" required>
                            <input
                              className={inputClass}
                              id="usa_phone"
                              name="usa_phone"
                              inputMode="tel"
                              placeholder="(555) 000-0000"
                              required
                            />
                          </Field>
                        </div>
                        <Field id="primary_contact_name" label="Primary contact Name" required>
                          <input
                            className={inputClass}
                            id="primary_contact_name"
                            name="primary_contact_name"
                            placeholder="e.g. Jordan Lee"
                            required
                          />
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="primary_contact_email" label="Primary contact email" required>
                            <input
                              className={inputClass}
                              id="primary_contact_email"
                              name="primary_contact_email"
                              type="email"
                              placeholder="jordan@example.com"
                              required
                            />
                          </Field>
                          <Field id="primary_contact_phone" label="Primary conntact phone:" required>
                            <input
                              className={inputClass}
                              id="primary_contact_phone"
                              name="primary_contact_phone"
                              type="tel"
                              placeholder="(555) 000-0000"
                              required
                            />
                          </Field>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="city" label="City" required>
                            <input
                              className={inputClass}
                              id="city"
                              name="city"
                              placeholder="e.g. Austin"
                              required
                            />
                          </Field>
                          <Field id="state" label="State" required>
                            <select
                              className={inputClass}
                              id="state"
                              name="state"
                              defaultValue=""
                              required
                            >
                              <option value="" disabled>
                                Select state
                              </option>
                              {states.map((state) => (
                                <option key={state} value={state}>
                                  {state}
                                </option>
                              ))}
                            </select>
                          </Field>
                        </div>
                        <Field id="country_of_origin" label="Country of origin" required>
                          <select
                            className={inputClass}
                            id="country_of_origin"
                            name="country_of_origin"
                            defaultValue=""
                            required
                          >
                            <option value="" disabled>
                              Select country
                            </option>
                            {countries.map((country) => (
                              <option key={country} value={country}>
                                {country}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="quality_system" label="Quality system" required>
                            <select
                              className={inputClass}
                              id="quality_system"
                              name="quality_system"
                              defaultValue=""
                              required
                            >
                              <option value="" disabled>
                                Select system
                              </option>
                              <option>ISO 9001</option>
                              <option>AS9100</option>
                              <option>ISO 13485</option>
                              <option>IATF 16949</option>
                              <option>Other</option>
                            </select>
                          </Field>
                          <Field id="business_size" label="Business size" required>
                            <select
                              className={inputClass}
                              id="business_size"
                              name="business_size"
                              defaultValue=""
                              required
                            >
                              <option value="" disabled>
                                Select size
                              </option>
                              <option>1–10 employees</option>
                              <option>11–50 employees</option>
                              <option>51–200 employees</option>
                              <option>201+ employees</option>
                            </select>
                          </Field>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="cage_code" label="CAGE code" required>
                            <input
                              className={inputClass}
                              id="cage_code"
                              name="cage_code"
                              placeholder="e.g. 1A2B3"
                              required
                            />
                          </Field>
                          <Field id="year_started" label="Year started" required>
                            <input
                              className={inputClass}
                              id="year_started"
                              name="year_started"
                              type="number"
                              min="1800"
                              max={new Date().getFullYear()}
                              placeholder="e.g. 1998"
                              required
                            />
                          </Field>
                        </div>
                        <Field id="logo" label="Company logo" required>
                          <input
                            className="block w-full cursor-pointer rounded-xl border border-slate-200 bg-white text-[13px] text-slate-500 file:mr-4 file:border-0 file:border-r file:border-slate-200 file:bg-slate-50 file:px-4 file:py-3.5 file:text-[13px] file:font-semibold file:text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-[#7367f0]/10"
                            id="logo"
                            name="logo"
                            type="file"
                            accept="image/png,image/jpeg,image/svg+xml,image/webp"
                            required
                          />
                        </Field>
                        <Field id="hero_statement" label="Hero statement" required>
                          <input
                            className={inputClass}
                            id="hero_statement"
                            name="hero_statement"
                            maxLength={140}
                            placeholder="A concise statement about what makes the company unique"
                            required
                          />
                        </Field>
                        <Field id="about_text" label="About the manufacturer" required>
                          <textarea
                            className={`${inputClass} h-28 resize-none py-3`}
                            id="about_text"
                            name="about_text"
                            placeholder="Describe the company, its capabilities, and the customers it serves..."
                            required
                          />
                        </Field>
                      </div>
                    )}

                    <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">
                      {step === 2 ? (
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 rounded-xl px-2 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
                        >
                          <ArrowIcon back />
                          Back
                        </button>
                      ) : (
                        <p className="hidden text-xs text-slate-400 sm:block">
                          <span className="text-[#7367f0]">*</span> Required fields
                        </p>
                      )}
                      <button
                        type="submit"
                        className="ml-auto inline-flex h-12 items-center gap-2 rounded-xl bg-[#7367f0] px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(115,103,240,0.28)] transition hover:-translate-y-0.5 hover:bg-[#6659eb] focus-visible:outline-[#7367f0] active:translate-y-0"
                      >
                        {step === 1 ? "Continue" : "Complete profile"}
                        <ArrowIcon />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
