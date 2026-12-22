import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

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

const ProductIcon = () => (
  <Icon>
    <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 9 9-4M12 12 3 8m9 4v9" />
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
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && <span className="ml-1 text-[#7367f0]">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 transition placeholder:text-slate-500 hover:border-slate-300 focus:border-[#6659d9] focus-visible:outline-[#6659d9]";

type ProductField = {
  id: string;
  label: string;
  placeholder?: string;
  options?: string[];
  type?: "url" | "number" | "textarea";
  required?: boolean;
};

const steps = [
  {
    title: "Product details",
    caption: "Identification and image",
    description: "Enter the product identifiers, lifecycle status, and image.",
  },
  {
    title: "Technical specifications",
    caption: "Performance and physical data",
    description: "Enter the product specifications. Include units where the field does not specify them.",
  },
] as const;

const details: ProductField[] = [
  { id: "model_number", label: "Model number", placeholder: "Enter model number", required: true },
  { id: "manufacturer_pn", label: "Manufacturer PN", placeholder: "Enter part number" },
  { id: "website_url", label: "Website URL", type: "url", placeholder: "https://example.com/product" },
  { id: "eccn_number", label: "ECCN Number", placeholder: "Enter export classification" },
  { id: "product_status", label: "Product status", options: ["Active", "End of Life", "Engineering"], required: true },
  { id: "trl_level", label: "TRL Level", placeholder: "Select TRL level", options: ["N/A", "1", "2", "3", "4", "5", "6", "7", "8", "9"] },
];

const technologies = ["Argon", "Iodine", "Kryton", "Mercury", "Xenon"];

const specifications: { title: string; fields: ProductField[] }[] = [
  {
    title: "Performance",
    fields: [
      { id: "maximum_thrust", label: "Maximum Thrust (mN)", type: "number", placeholder: "Enter millinewtons" },
      { id: "minimum_thrust", label: "Minimum Thrust (mN)", type: "number", placeholder: "Enter millinewtons" },
      { id: "thrust_efficiency", label: "Thrust Efficiency (%)", type: "number", placeholder: "Enter percent, e.g. 75" },
      { id: "input_power", label: "Input Power (watts)", type: "number", placeholder: "Enter watts" },
      { id: "specific_impulse", label: "Specific Impulse (seconds)", type: "number", placeholder: "Enter seconds" },
      { id: "massflow", label: "Massflow (mg/sec)", type: "number", placeholder: "Enter milligrams per second" },
      { id: "modes", label: "Modes", options: ["Single Power", "High/Low Power"] },
      { id: "input_voltage", label: "Input Voltage", placeholder: "Enter value or range and unit" },
    ],
  },
  {
    title: "Physical and environmental",
    fields: [
      { id: "operating_temp_range", label: "Operating Temp Range", placeholder: "Enter range and unit" },
      { id: "storage_temp_range", label: "Storage Temp Range", placeholder: "Enter range and unit" },
      { id: "weight", label: "Weight (grams)", type: "number", placeholder: "Enter grams" },
      { id: "dimensions", label: "Dimensions (mm)", placeholder: "Length × width × height in millimeters" },
      { id: "volume_in3", label: "Volume (in³)", type: "number", placeholder: "Enter volume" },
    ],
  },
  {
    title: "Features and applications",
    fields: [
      { id: "key_features", label: "Key Features", type: "textarea", placeholder: "List the main product features" },
      { id: "design_standards", label: "Design Standards", type: "textarea", placeholder: "List applicable standards" },
      { id: "applications", label: "Applications", type: "textarea", placeholder: "Describe intended uses" },
    ],
  },
];

function ProductInput({ field }: { field: ProductField }) {
  const { id, label, placeholder, options, type, required } = field;
  const props = { id, name: id, required, className: inputClass };

  return (
    <div className={type === "textarea" ? "sm:col-span-2" : undefined}>
      <Field id={id} label={label} required={required}>
        {options ? (
          <select {...props} defaultValue="">
            <option value="" disabled={required}>{placeholder ?? `Select ${id === "modes" ? "mode" : label.toLowerCase()}`}</option>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
        ) : type === "textarea" ? (
          <textarea {...props} className={`${inputClass} h-auto min-h-24 resize-y py-3`} placeholder={placeholder} />
        ) : (
          <input
            {...props}
            type={type ?? "text"}
            placeholder={placeholder}
            min={type === "number" ? 0 : undefined}
            step={type === "number" ? "any" : undefined}
          />
        )}
      </Field>
    </div>
  );
}

type FileField = {
  id: string;
  label: string;
  accept: string;
  help: string;
  downloadLabel: string;
  previewImage?: boolean;
};

const productImage: FileField = {
  id: "product_image",
  label: "Product image",
  accept: "image/png,image/jpeg,image/webp",
  help: "Choose a PNG, JPEG, or WebP image. You can preview and download it here.",
  downloadLabel: "Download image",
  previewImage: true,
};

const attachments: FileField[] = [
  {
    id: "datasheet",
    label: "Datasheet (optional)",
    accept: ".pdf,application/pdf",
    help: "Choose a PDF datasheet.",
    downloadLabel: "Download datasheet",
  },
  {
    id: "cad_file",
    label: "CAD file (optional)",
    accept: ".step,.stp,.iges,.igs,.stl,.dwg,.dxf,.sldprt,.sldasm,.x_t,.x_b,.sat,.3mf,.f3d,.zip",
    help: "Choose a CAD file, such as STEP, IGES, or STL, or a ZIP archive.",
    downloadLabel: "Download CAD file",
  },
];

function FileBlock({ id, label, accept, help, downloadLabel, previewImage }: FileField) {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [failed, setFailed] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <Field id={id} label={label}>
      <div className="rounded-xl border border-dashed border-indigo-300 bg-[#f8f7ff] p-4">
        <p id={`${id}-help`} className="mb-3 text-sm text-slate-600">
          {help}
        </p>
        <input
          ref={input}
          className="block min-h-12 w-full min-w-0 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 file:mr-3 file:min-h-12 file:cursor-pointer file:border-0 file:bg-indigo-100 file:px-3 file:font-semibold file:text-indigo-900 focus-visible:outline-[#6659d9]"
          id={id}
          name={id}
          type="file"
          accept={accept}
          aria-describedby={`${id}-help`}
          onChange={(event) => {
            setFile(event.currentTarget.files?.[0] ?? null);
            setUrl("");
            setFailed(false);
          }}
        />
        {file && url && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {previewImage && (failed ? (
              <span className="text-sm text-slate-700" role="status">Image preview unavailable.</span>
            ) : (
              <img className="h-20 w-24 rounded-lg border border-slate-200 bg-white object-contain" src={url} alt="Selected product image" onError={() => setFailed(true)} />
            ))}
            <a className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-[#4e43b8] hover:underline" href={url} download={file.name}>
              {downloadLabel}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-slate-700 hover:underline"
              aria-label={`Remove ${file.name}`}
              onClick={() => {
                if (input.current) {
                  input.current.value = "";
                  input.current.focus();
                }
                setFile(null);
                setUrl("");
                setFailed(false);
              }}
            >
              Remove file
            </button>
          </div>
        )}
      </div>
    </Field>
  );
}

function BrandLogo({ mobile = false }: { mobile?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={mobile ? "flex min-h-10 min-w-0 items-center rounded-lg bg-[#29245b] px-2.5 py-1.5 lg:hidden" : "relative flex min-h-10 items-center"}>
      {failed ? (
        <span className="text-sm font-bold text-white">EXO</span>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}exologo_white_outlined.svg`}
          alt="EXO"
          width={280}
          height={61}
          className={mobile ? "h-auto w-28 max-w-full sm:w-36" : "h-auto w-[200px] max-w-full"}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [technologyError, setTechnologyError] = useState(false);
  const firstTechnology = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const completionHeading = useRef<HTMLHeadingElement>(null);
  const focusOnChange = useRef(false);
  const currentStep = steps[step - 1];
  const formTitle = step === 1 ? "Product Information Form - Thrusters" : "Product Information Form";

  useEffect(() => {
    if (focusOnChange.current) {
      (submitted ? completionHeading : heading).current?.focus();
      focusOnChange.current = false;
    }
  }, [step, submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1 && !new FormData(event.currentTarget).has("technology")) {
      setTechnologyError(true);
      firstTechnology.current?.focus();
      return;
    }
    focusOnChange.current = true;
    if (step === 1) {
      setStep(2);
      return;
    }
    setSubmitted(true);
  }

  function startNextProduct(clearIdentifiers: boolean) {
    if (clearIdentifiers) {
      for (const name of ["model_number", "manufacturer_pn"]) {
        const input = form.current?.elements.namedItem(name);
        if (input instanceof HTMLInputElement) input.value = "";
      }
    }
    focusOnChange.current = true;
    setSubmitted(false);
    setStep(1);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] p-3 text-slate-900 sm:p-6 lg:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1240px] overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_24px_80px_rgba(32,38,66,0.08)] lg:min-h-[calc(100vh-4rem)]">
        <aside className="relative hidden w-[330px] flex-col overflow-hidden bg-[#29245b] p-10 text-white lg:flex">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[48px] border-white/[0.035]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#7367f0]/20 blur-2xl" />

          <BrandLogo />

          <div className="relative mt-20">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-indigo-300">
              {formTitle}
            </p>
            <p className="text-[30px] font-semibold leading-[1.2] tracking-[-0.03em]">
              Build your product profile
            </p>
          </div>

          <ol className="relative mt-14 space-y-1">
            {steps.map(({ title, caption }, index) => {
              const number = index + 1;
              const active = !submitted && step === number;
              const done = submitted || step > number;
              return (
                <li key={title} className="flex gap-4" aria-current={active ? "step" : undefined}>
                  <div className="flex flex-col items-center">
                    <span className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold ${
                      active ? "border-white bg-white text-[#29245b]" : "border-indigo-200/50 text-indigo-100"
                    }`}>
                      {done ? <><CheckIcon /><span className="sr-only">Completed</span></> : number}
                    </span>
                    {number === 1 && <span className="h-11 w-px bg-indigo-300/25" />}
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-indigo-200">{caption}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="relative mt-auto border-t border-white/10 pt-6">
            <p className="text-xs leading-5 text-indigo-100/50">
              Need help?{" "}
              <a className="font-semibold text-white hover:underline" href="mailto:data@exosearch.io">
                Contact our team
              </a>
            </p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-10 lg:px-14">
            <BrandLogo mobile />
            <div className="hidden items-center gap-2 text-sm font-medium text-slate-600 lg:flex">
              <LockIcon />
              Browser session only
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs font-semibold text-slate-500">
                {submitted ? "Complete" : `Step ${step} of 2`}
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
              {submitted && (
                <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckIcon className="h-8 w-8" />
                  </div>
                  <h1 ref={completionHeading} tabIndex={-1} className="mt-6 text-2xl font-bold tracking-tight">
                    Product form complete
                  </h1>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Your entries are available to reuse in this browser session only.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => startNextProduct(false)}
                      className="min-h-11 rounded-xl bg-[#29245b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#35306c]"
                    >
                      Add another product
                    </button>
                    <button
                      type="button"
                      onClick={() => startNextProduct(true)}
                      aria-describedby="similar-product-help"
                      className="min-h-11 rounded-xl border border-[#5c50d6] px-5 py-3 text-sm font-semibold text-[#4e43b8] transition hover:bg-indigo-50"
                    >
                      Enter a similar product
                    </button>
                  </div>
                  <p id="similar-product-help" className="mt-3 text-sm text-slate-600">
                    Both options reuse your entries. A similar product starts with a blank model number and manufacturer PN.
                  </p>
                </div>
              )}
              <div hidden={submitted}>
                  <div className="mb-8">
                    <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#f0efff] text-[#7367f0]">
                      {step === 1 ? <ProductIcon /> : <BriefcaseIcon />}
                    </div>
                    <h1 ref={heading} tabIndex={-1} className="text-[27px] font-bold tracking-[-0.025em] text-[#25233a]">
                      {formTitle}
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                      {currentStep.description}
                    </p>
                  </div>

                  <form ref={form} onSubmit={handleSubmit}>
                    <fieldset hidden={step !== 1} disabled={step !== 1} className="min-w-0 space-y-5">
                      <legend className="sr-only">Product details</legend>
                      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                        {details.map((field) => <ProductInput key={field.id} field={field} />)}
                      </div>
                      <fieldset
                        className="min-w-0"
                        aria-describedby="technology-help"
                        onChange={() => setTechnologyError(false)}
                      >
                        <legend className="mb-2 text-sm font-semibold text-slate-700">
                          Technology <span className="text-[#5c50d6]" aria-hidden="true">*</span>
                        </legend>
                        <p id="technology-help" className="mb-2 text-sm text-slate-600">
                          Select all that apply. At least one is required.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {technologies.map((technology, index) => (
                            <label key={technology} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-medium text-slate-700 has-checked:border-indigo-500 has-checked:bg-indigo-50">
                              <input
                                ref={index === 0 ? firstTechnology : undefined}
                                type="checkbox"
                                name="technology"
                                value={technology}
                                aria-invalid={technologyError || undefined}
                                aria-describedby={technologyError ? "technology-error" : undefined}
                                className="size-4 accent-[#5c50d6] focus-visible:outline-[#5c50d6]"
                              />
                              {technology}
                            </label>
                          ))}
                        </div>
                        {technologyError && (
                          <p id="technology-error" role="alert" className="mt-2 text-sm text-red-700">
                            Select at least one technology to continue.
                          </p>
                        )}
                      </fieldset>
                      <FileBlock {...productImage} />
                    </fieldset>
                    <fieldset hidden={step !== 2} disabled={step !== 2} className="min-w-0 space-y-7">
                      <legend className="sr-only">Technical specifications</legend>
                      {specifications.map(({ title, fields }) => (
                        <fieldset key={title} className="min-w-0 border-t border-slate-200">
                          <legend className="pr-3 text-sm font-bold text-[#29245b]">{title}</legend>
                          <div className="grid gap-5 pt-3 sm:grid-cols-2">
                            {fields.map((field) => <ProductInput key={field.id} field={field} />)}
                          </div>
                        </fieldset>
                      ))}
                      <fieldset className="min-w-0 border-t border-slate-200">
                        <legend className="pr-3 text-sm font-bold text-[#29245b]">Product files</legend>
                        <div className="grid gap-5 pt-3">
                          {attachments.map((file) => <FileBlock key={file.id} {...file} />)}
                        </div>
                      </fieldset>
                    </fieldset>

                    <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">
                      {step === 2 ? (
                        <button
                          type="button"
                          onClick={() => {
                            focusOnChange.current = true;
                            setStep(1);
                          }}
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
                        >
                          <ArrowIcon back />
                          Back
                        </button>
                      ) : (
                        <p className="text-sm text-slate-600">
                          <span className="text-[#5c50d6]">*</span> Required
                        </p>
                      )}
                      <button
                        type="submit"
                        className="ml-auto inline-flex h-12 items-center gap-2 rounded-xl bg-[#5c50d6] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(115,103,240,0.28)] transition hover:bg-[#4e43b8] focus-visible:outline-[#5c50d6]"
                      >
                        {step === 1 ? "Continue" : "Finish product form"}
                        <ArrowIcon />
                      </button>
                    </div>
                  </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
