import "./App.css"
import "./index.css"
import {
  IconCircleCheck,
  IconBulb,
  IconSettings,
  IconBuildingFactory,
  IconSettings as IconSettings2,
  IconChartBar,
  IconUsers,
  IconFileDescription,
  IconBulb as IconBulb2,
  IconWindmill,
  IconCloudComputing,
  IconId,
  IconBrain,
  IconClipboardList,
  IconUsers as IconUsers2,
  IconRobot,
  IconMenu2,
  IconX,
} from "@tabler/icons-react"
import { useState } from "react"

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          <span className="font-bold tracking-wide text-[#0fb391] text-lg sm:text-xl flex items-center gap-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 1024 1024"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="inline-block"
            >
              <rect x="212" y="137" width="300" height="500" fill="#539a9e" />
              <rect x="512" y="387" width="300" height="500" fill="#539a9e" />
            </svg>
            BRIGHTCONE
          </span>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-700 text-sm lg:text-base">
            <button className="hover:text-gray-900 transition">Solutions</button>
            <button className="hover:text-gray-900 transition">Products</button>
            <button className="hover:text-gray-900 transition">Industries</button>
            <button className="hover:text-gray-900 transition">Case studies</button>
            <button className="hover:text-gray-900 transition">Ecosystem</button>
            <button className="hover:text-gray-900 transition">About us</button>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center rounded-md bg-[#33858a] px-4 py-2 text-white text-sm shadow-soft hover:bg-[#2d717a] transition">
              Book a Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-md text-gray-700 hover:text-gray-900 transition"
            >
              {mobileMenuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200/50 shadow-soft mx-4 mt-2 mb-4 rounded-xl px-4 py-4 space-y-1">
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              Solutions
            </button>
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              Products
            </button>
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              Industries
            </button>
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              Case studies
            </button>
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              Ecosystem
            </button>
            <button className="block w-full text-left py-3 px-2 text-gray-700 hover:text-[#0fb391] hover:bg-gray-50 rounded-md transition font-medium">
              About us
            </button>
            <div className="pt-2 mt-2 border-t border-gray-200">
              <button className="w-full rounded-md bg-[#33858a] px-4 py-2.5 text-white text-sm font-medium shadow-soft hover:bg-[#2d717a] transition">
                Book a Demo
              </button>
            </div>
          </nav>
        )}
      </header>
    )
  }

  const Hero = () => {
    return (
      <section className="relative bg-gray-100 overflow-hidden pt-12 sm:pt-16 md:pt-18 lg:pt-20">
        {/* Left Blob Container with Image */}
        <div className="hidden md:block absolute -left-20 sm:-left-10 md:left-0 lg:-left-20 top-10 sm:top-20 md:top-32 w-40 h-40 sm:w-60 sm:h-60 md:w-96 md:h-96 lg:w-[45rem] lg:h-[45rem] pointer-events-none">
          {/* Blurred background gradient */}
          <div
            className="absolute inset-0 rounded-full blur-sm"
            style={{
              background: 'radial-gradient(circle closest-side, rgba(16, 185, 129, 0.25), rgba(16, 185, 129, 0.1) 50%, transparent 70%)'
            }}
          />
          {/* Image centered in blob */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full border-4 border-white shadow-soft object-cover float-slow"
              src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop"
              alt="avatar"
            />
          </div>
        </div>

        {/* Right Blob Container with Image */}
        <div className="hidden md:block absolute -right-20 sm:-right-10 md:right-0 lg:-right-20 -top-10 sm:top-0 md:top-5 w-40 h-40 sm:w-60 sm:h-60 md:w-96 md:h-96 lg:w-[50rem] lg:h-[50rem] pointer-events-none">
          {/* Blurred background gradient */}
          <div
            className="absolute inset-0 rounded-full blur-sm"
            style={{
              background: 'radial-gradient(circle closest-side, rgba(244, 114, 182, 0.2), rgba(244, 114, 182, 0.1) 50%, transparent 70%)'
            }}
          />
          {/* Image centered in blob */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full border-4 border-white shadow-soft object-cover float-slow"
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop"
              alt="avatar"
            />
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 lg:py-32">
          <h1 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            From AI Complexity to
            <br />
            <span className="text-[#0fb391]">Clarity. Focus. Impact.</span>
          </h1>

          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl sm:max-w-3xl text-center text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Most AI projects stall at the pilot stage – too complex, too generic, too risky to scale. Brightcone.ai
            helps enterprises move beyond experiments to impact with secure, role‑aware AI platforms and tailored
            services.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-[#0eb392] px-6 sm:px-8 py-2.5 text-white text-sm sm:text-base border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition">
              Book a Demo
            </button>
            <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-black px-6 sm:px-8 py-2.5 text-black text-sm sm:text-base hover:bg-gray-100 transition">
              Talk to an Expert
            </button>
          </div>

          <div className="mt-12 sm:mt-28 md:mt-36 lg:mt-40 relative">
            {/* Container for cards - responsive layout */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
              <div className="flex flex-col md:flex-row items-center md:items-center justify-center gap-6 sm:gap-8 md:gap-8 lg:gap-10 xl:gap-12 relative">
                {/* Left Card - 9,823 Project completed - positioned under Book a Demo button */}
                <div className="w-fit sm:w-auto md:w-auto tilt-left md:absolute md:left-1/2 md:-translate-x-[120%] lg:-translate-x-[140%] xl:-translate-x-[160%]">
                  <div className="rounded-xl bg-[#33858a] py-2.5 sm:py-3 md:py-3 lg:py-3.5 text-white shadow-soft text-center w-full sm:w-auto min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px]">
                    <span className="block text-xl sm:text-2xl md:text-2xl lg:text-2xl font-semibold tracking-tight">9,823</span>
                    <span className="block text-xs sm:text-sm md:text-xs lg:text-sm opacity-90 mt-0.5 sm:mt-1 whitespace-nowrap">Project completed</span>
                  </div>
                </div>

                {/* Right Card - Monthly Project Views */}
                <div className="w-full sm:w-auto md:w-auto tilt-right md:absolute md:right-1/2 md:translate-x-[120%] lg:translate-x-[140%] xl:translate-x-[160%]">
                  <div className="glass-card rounded-xl p-3 sm:p-3.5 md:p-3 lg:p-3.5 shadow-soft overflow-hidden w-full sm:w-auto min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px]">
                    <svg
                      width="100%"
                      height="auto"
                      viewBox="0 0 220 120"
                      preserveAspectRatio="xMidYMid meet"
                      fill="none"
                      className="w-full h-auto"
                    >
                      <rect x="0" y="0" width="220" height="120" rx="12" fill="white" />
                      <path
                        d="M10 100 C 40 95, 50 70, 70 75 S 110 85, 130 70 170 50, 210 90"
                        stroke="#10b981"
                        strokeWidth="3"
                        fill="none"
                      />
                      <g fill="#94a3b8" fontSize="9">
                        <text x="10" y="15">
                          Monthly Project Views
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const TrustedBy = () => {
    return (
      <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 text-center">
            <div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-teal-600">98%</div>
              <div className="mt-2 text-sm sm:text-base text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-teal-600">1M+</div>
              <div className="mt-2 text-sm sm:text-base text-gray-600">End Users Reached</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-teal-600">30+</div>
              <div className="mt-2 text-sm sm:text-base text-gray-600">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-teal-600">50%</div>
              <div className="mt-2 text-sm sm:text-base text-gray-600">Faster Time-to-Impact</div>
            </div>
          </div>

          <h3 className="mt-12 sm:mt-14 md:mt-16 text-center text-xs sm:text-sm tracking-[.25em] font-semibold text-gray-900 uppercase">
            Trusted by Industry Leaders
          </h3>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center gap-4 sm:gap-6 md:gap-8 text-gray-400">
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">Census</span>
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">epsor</span>
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">figures</span>
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">pennylane</span>
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">airfocus</span>
            <span className="justify-self-center text-sm sm:text-base md:text-lg font-medium">GetAccept</span>
          </div>
        </div>
      </section>
    )
  }

  const Solutions = () => {
    return (
      <section className="bg-slate-50 py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Solutions That Deliver Business Impact
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-center text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Most enterprises are stuck in endless pilots. Brightcone's solutions cut through the noise, reduce risk, and
            deliver measurable business impact in weeks, not years.
          </p>

          <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14 grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {[
              {
                icon: <IconBulb size={32} stroke={1} />,
                title: "Advisory & Strategy",
                desc: "We guide enterprises from curiosity to clarity with structured adoption roadmaps.",
                points: [
                  "Use Case Discovery & ROI Modeling",
                  "MVP Roadmaps with success criteria",
                  "De‑Risked Adoption for governance",
                ],
                outcome: "Clear, executable AI adoption plans.",
              },
              {
                icon: <IconSettings size={32} stroke={1} />,
                title: "AI Engineering",
                desc: "Building the technical foundation for reliable, scalable AI.",
                points: [
                  "Agentic Platforms & Voice Agents",
                  "Predictive AI and Agentic RAG",
                  "Custom LLMs for specific needs",
                ],
                outcome: "Production‑ready, secure, and scalable AI.",
              },
              {
                icon: <IconBuildingFactory size={32} stroke={1} />,
                title: "Industry‑Specific Services",
                desc: "Deep expertise in regulated and operationally complex domains.",
                points: [
                  "Healthcare: Clinical insights, claims automation",
                  "Transportation: Predictive scheduling",
                  "Enterprise Ops: Knowledge copilots",
                ],
                outcome: "Tailored AI that understands your challenges.",
              },
            ].map((solution, idx) => (
              <div key={idx} className="rounded-xl bg-white p-5 sm:p-6 md:p-8 border border-slate-200 shadow-soft">
                <div className="h-12 w-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                  {solution.icon}
                </div>
                <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl font-semibold text-slate-900">{solution.title}</h3>
                <p className="mt-2 text-slate-600 text-sm md:text-base">{solution.desc}</p>
                <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-3 text-slate-700 text-xs sm:text-sm">
                  {solution.points.map((point, i) => (
                    <li key={i} className="flex gap-2 sm:gap-3">
                      <IconCircleCheck size={16} className="text-teal-600 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 sm:mt-6 font-semibold text-slate-900 text-sm sm:text-base">
                  Outcome: {solution.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const Enterprise = () => {
    return (
      <section className="bg-white py-12 sm:py-16 md:py-24 lg:py-32 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Enterprise‑Ready AI Platforms
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-lg text-center text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            We don't just advise—we deliver. Our flagship Brightcone Platform provides the secure foundation, while our
            product suite solves specific business challenges.
          </p>

          <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              {
                icon: <IconSettings2 size={28} className="text-red-500" />,
                title: "Bright Bot – AI Help Desk",
                desc: "AI‑powered help desk for instant responses, automated reports, and integrated workflows.",
              },
              {
                icon: <IconChartBar size={28} className="text-green-500" />,
                title: "Bright Insights – Document Intelligence",
                desc: "Summarize research, SOPs, and reports in seconds and extract key insights.",
              },
              {
                icon: <IconUsers size={28} className="text-blue-500" />,
                title: "Bright Connect – AI Contact Center",
                desc: "Omnichannel AI for employee, customer, and patient engagement across voice, chat, and email.",
              },
              {
                icon: <IconFileDescription size={28} className="text-purple-500" />,
                title: "Bright Predict – Workforce Forecasting",
                desc: "Anticipate workforce needs, reduce attrition, and right‑size staffing with precision.",
              },
              {
                icon: <IconBulb2 size={28} className="text-orange-500" />,
                title: "Bright Schedule – AI‑Driven Scheduling",
                desc: "Smart scheduling to optimize resource usage, reduce no‑shows, and cut administrative burden.",
              },
              {
                icon: <IconWindmill size={28} className="text-green-400" />,
                title: "Bright Notes – Clinical Assistant",
                desc: "AI assistant for clinicians to automate notes, dictation, and summaries, reducing burnout.",
              },
            ].map((product, idx) => (
              <div key={idx}>
                {product.icon}
                <h3 className="mt-2 sm:mt-3 font-semibold text-slate-900 text-base sm:text-lg">{product.title}</h3>
                <p className="mt-1 sm:mt-2 leading-6 text-slate-600 text-sm md:text-base">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const Secure = () => {
    return (
      <section className="py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Secure, Flexible, and Integrated
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-center text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Brightcone works across your enterprise stack without rip-and-replace, integrating seamlessly with the tools
            your teams already rely on.
          </p>

          <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8 text-center">
            {[
              { icon: <IconCloudComputing size={32} />, title: "Cloud Infrastructure", desc: "AWS · Azure · GCP" },
              { icon: <IconId size={32} />, title: "Identity & Security", desc: "Okta · Azure AD" },
              { icon: <IconBrain size={32} />, title: "AI Governance", desc: "Polygrat" },
              { icon: <IconClipboardList size={32} />, title: "Applications", desc: "ServiceNow · Salesforce" },
              { icon: <IconUsers2 size={32} />, title: "Collaboration", desc: "Teams · Slack · Outlook" },
              { icon: <IconRobot size={32} />, title: "Multi-Model AI", desc: "UX Pilot AI · UX Pilot · Gemini" },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto text-black">
                  {item.icon}
                </div>
                <h3 className="mt-2 sm:mt-3 md:mt-4 font-semibold text-slate-900 text-xs sm:text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 sm:mt-1 text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const WhyChoose = () => {
    return (
      <section className="py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Why Choose Brightcone
          </h2>

          <div className="max-w-2xl mx-auto mt-8 sm:mt-10 md:mt-12 lg:mt-14 space-y-3 sm:space-y-4 md:space-y-6">
            {[
              {
                title: "Enterprise‑Grade security & compliance",
                desc: "Role‑Based Access Control (RBAC) with tenant isolation. Built‑in PII/PHI redaction and encrypted memory. Audit logging and observability aligned with enterprise standards.",
              },
              {
                title: "ROI in 90 Days",
                desc: "Our agile delivery approach focuses on rapid prototyping and iterative deployment, ensuring you see measurable business value in the first quarter.",
              },
              {
                title: "Outcome‑oriented Methodology",
                desc: "We begin with your business goals and work backward, ensuring every AI solution is tied to a clear, measurable outcome that matters to your bottom line.",
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 sm:p-5 md:p-6">
                <div className="font-semibold text-slate-900 text-sm sm:text-base md:text-lg">{item.title}</div>
                <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <span className="text-xs sm:text-sm md:text-base text-slate-700">Still have questions?</span>
              <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-black px-4 py-2 text-xs sm:text-sm md:text-base text-black hover:bg-gray-100 transition">
                Talk to an Expert <span className="ml-2">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const ProofOfImpact = () => {
    return (
      <section className="py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Proof of Impact & Our Delivery Approach
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-center text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            From Fortune 500s to innovators, our clients trust us to turn AI potential into tangible results. Here's how
            we deliver impact in just 90 days.
          </p>

          <div className="relative mt-8 sm:mt-10 md:mt-12 lg:mt-16">
            <div className="absolute -top-8 sm:-top-10 md:-top-16 -left-4 sm:-left-8 md:-left-16 h-32 sm:h-40 md:h-56 w-32 sm:w-40 md:w-56 rounded-full bg-gradient-to-tr from-orange-400 to-yellow-300 opacity-60 blur-3xl" />

            <div className="relative z-10 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 md:p-8 shadow-soft">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <img
                  className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-xl object-cover ring-1 ring-slate-200 flex-shrink-0"
                  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=300&auto=format&fit=crop"
                  alt="client"
                />

                <div className="text-slate-700 text-center md:text-left">
                  <p className="leading-6 sm:leading-7 text-sm sm:text-base md:text-lg">
                    "Brightcone's AI platform transformed our clinical documentation process, reducing physician burnout
                    by 30% and allowing our teams to focus on what matters most—patient care. Their 90‑day delivery was
                    not just a promise; it was a reality."
                  </p>
                  <div className="mt-4 sm:mt-5 text-xs sm:text-sm text-slate-500">
                    — Andrew Wilkinson
                    <br />
                    CEO at Tiny
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const ImpactCTABanner = () => {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#2b7a7a] text-white px-4 sm:px-8 md:px-16 py-12 sm:py-16 md:py-20 shadow-soft">
            <div className="hidden sm:block pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
              <div className="absolute left-8 md:left-[150px] top-[-50px] md:top-[-100px] h-24 md:h-[180px] w-24 md:w-[180px] rounded-full border-4 md:border-[32px] border-white/20" />
              <div className="absolute right-8 md:right-[150px] top-[-50px] md:top-[-100px] h-24 md:h-[180px] w-24 md:w-[180px] rounded-full border-4 md:border-[32px] border-white/20" />
              <div className="absolute left-8 md:left-[150px] bottom-[-50px] md:bottom-[-100px] h-24 md:h-[180px] w-24 md:w-[180px] rounded-full border-4 md:border-[32px] border-white/20" />
              <div className="absolute right-8 md:right-[50px] bottom-[-50px] md:bottom-[-100px] h-24 md:h-[180px] w-24 md:w-[180px] rounded-full border-4 md:border-[32px] border-white/20" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">Let's Turn AI Into Impact.</h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
                Brightcone partners with enterprises to deliver clarity, focus, and outcomes—moving beyond pilots to
                scale with confidence.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-[#0eb392] px-6 sm:px-8 py-2.5 text-sm sm:text-base font-medium text-white hover:bg-[#0da383] transition">
                  Book a Demo
                </button>
                <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-white px-6 sm:px-8 py-2.5 text-sm sm:text-base font-medium text-black border border-black hover:bg-gray-100 transition">
                  Contact us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white pt-12 sm:pt-16 md:pt-24 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-3">
                <span className="font-bold tracking-wide text-[#0fb391] text-lg sm:text-xl flex items-center gap-1">
            <svg
              width="24"
              height="24"
              viewBox="0 0 1024 1024"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="inline-block"
            >
              <rect x="212" y="137" width="300" height="500" fill="#539a9e" />
              <rect x="512" y="387" width="300" height="500" fill="#539a9e" />
            </svg>
            BRIGHTCONE
          </span>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">"Clarity. Focus. Impact."</p>

              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                >
                  <svg
                    fill="#ffffff"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    width="16"
                    height="16"
                  >
                    <g id="7935ec95c421cee6d86eb22ecd125aef">
                      <path d="M116.504,500.219V170.654H6.975v329.564H116.504 L116.504,500.219z M61.751,125.674c38.183,0,61.968-25.328,61.968-56.953c-0.722-32.328-23.785-56.941-61.252-56.941 C24.994,11.781,0.5,36.394,0.5,68.722c0,31.625,23.772,56.953,60.53,56.953H61.751L61.751,125.674z M177.124,500.219 c0,0,1.437-298.643,0-329.564H286.67v47.794h-0.727c14.404-22.49,40.354-55.533,99.44-55.533 c72.085,0,126.116,47.103,126.116,148.333v188.971H401.971V323.912c0-44.301-15.848-74.531-55.497-74.531 c-30.254,0-48.284,20.38-56.202,40.08c-2.897,7.012-3.602,16.861-3.602,26.711v184.047H177.124L177.124,500.219z" />
                    </g>
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="X"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Case studies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Eco system
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Insights
                  </a>
                </li>
              </ul>
            </div>

            {/* About */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">About</h4>
              <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 sm:pt-8">
            <p className="text-center text-gray-400 text-xs sm:text-sm">©Brightcone 2024. All rights reserved</p>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <div className="relative overflow-hidden">
        <Header />
        <Hero />
      <TrustedBy />
      <Solutions />
      <Enterprise />
      <Secure />
      <WhyChoose />
      <ProofOfImpact />
      <ImpactCTABanner />
      <Footer />
    </div>
  )
}

export default App
