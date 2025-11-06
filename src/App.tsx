import './App.css'
import {
  IconCircleCheck,
  IconChartBar,
  IconUsers,
  IconFileDescription,
  IconWindmill,
  IconBulb,
  IconSettings,
  IconBuildingFactory,
  IconCloudComputing,
  IconId,
  IconBrain,
  IconClipboardList,
  IconRobot,
} from '@tabler/icons-react'

function App() {
  return (
    <div className="bg-white relative overflow-hidden">
      <div className="min-h-screen bg-gray-100 overflow-hidden">
        {/* background blobs */}
        <div className="bg-blob-left" />
        <div className="bg-blob-right" />

        {/* Nav */}
        <div className="max-w-7xl mx-auto flex items-center justify-between py-5 px-6">
          <span className="font-bold tracking-wide text-teal-600 text-xl">
            BRIGHTCONE
          </span>
          <div className="hidden md:flex items-center gap-8 text-gray-700">
            <button className="hover:text-gray-900">Solutions</button>
            <button className="hover:text-gray-900">Products</button>
            <button className="hover:text-gray-900">Industries</button>
            <button className="hover:text-gray-900">Case studies</button>
            <button className="hover:text-gray-900">Ecosystem</button>
            <button className="hover:text-gray-900">About us</button>
          </div>
          <a
            className="ml-4 inline-flex items-center rounded-md bg-teal-700 px-4 py-2 text-white shadow-soft"
            href="#"
          >
            Book a Demo
          </a>
        </div>

        {/* Hero */}
        <section className="relative max-w-6xl mx-auto px-6 pt-24">
          <h1 className="text-center text-4xl md:text-6xl font-bold text-gray-900">
            From AI Complexity to
            <br />
            <span className="text-teal-600">Clarity. Focus. Impact.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-gray-600 md:text-lg">
            Most AI projects stall at the pilot stage – too complex, too <br />{' '}
            generic, too risky to scale. Brightcone.ai helps enterprises <br />{' '}
            move beyond experiments to impact with secure, role‑ <br /> aware AI
            platforms and tailored services.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center rounded-md bg-[#0fb492] px-8 py-2.5 text-white border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Book a Demo
            </a>
            <a
              href="#"
              className="inline-flex items-center rounded-md border border-black px-6 py-2.5 text-black"
            >
              Talk to an Expert
            </a>
          </div>

          {/* Bottom stat cards */}
          <div className="mt-12 max-w-3xl mx-auto flex items-center justify-between">
            <div className="tilt-left">
              <div className="rounded-xl bg-emerald-600 px-6 py-4 text-white shadow-soft">
                <div className="text-3xl font-extrabold tracking-tight">
                  9,823
                </div>
                <div className="text-sm opacity-90">Project completed</div>
              </div>
            </div>
            <div className="tilt-right">
              <div className="glass-card rounded-xl p-4 shadow-soft overflow-hidden">
                {/* simple sparkline */}
                <svg width="220" height="120" viewBox="0 0 220 120" fill="none">
                  <rect
                    x="0"
                    y="0"
                    width="220"
                    height="120"
                    rx="12"
                    fill="white"
                  />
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

          {/* Floating avatars inside bg blobs */}
          <img
            className="hidden md:block absolute left-5 top-2/3 h-20 w-20 -translate-y-1/2 rounded-full border-4 border-white shadow-soft float-slow z-10"
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop"
            alt="avatar"
          />
          <img
            className="hidden md:block absolute right-50 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border-4 border-white shadow-soft float-slow z-10"
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop"
            alt="avatar"
          />
        </section>
      </div>

      {/* Impact metrics + logos */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* four key stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-teal-600">
                98%
              </div>
              <div className="mt-2 text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-teal-600">
                1M+
              </div>
              <div className="mt-2 text-gray-600">End Users Reached</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-teal-600">
                30+
              </div>
              <div className="mt-2 text-gray-600">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-teal-600">
                50%
              </div>
              <div className="mt-2 text-gray-600">Faster Time-to-Impact</div>
            </div>
          </div>

          {/* logos */}
          <h3 className="mt-16 text-center text-sm tracking-[.25em] font-semibold text-gray-900">
            TRUSTED BY INDUSTRY LEADERS
          </h3>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center gap-8 text-gray-400">
            <span className="justify-self-center text-lg font-medium">
              Census
            </span>
            <span className="justify-self-center text-lg font-medium">
              epsor
            </span>
            <span className="justify-self-center text-lg font-medium">
              figures
            </span>
            <span className="justify-self-center text-lg font-medium">
              pennylane
            </span>
            <span className="justify-self-center text-lg font-medium">
              airfocus
            </span>
            <span className="justify-self-center text-lg font-medium">
              GetAccept
            </span>
          </div>
        </div>
      </section>

       

      {/* Solutions section */}
      <section className="bg-slate-50 py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900">
            Solutions That Deliver Business Impact
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-slate-600 text-lg">
            Most enterprises are stuck in endless pilots. Brightcone’s solutions
            cut through the noise, reduce risk, and deliver measurable business
            impact in weeks, not years.
          </p>

          <div className="mt-12 grid gap-6 md:gap-8 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 md:p-8 border border-slate-200 shadow-soft">
              <div className="h-10 w-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                <IconBulb size={20} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                Advisory & Strategy
              </h3>
              <p className="mt-2 text-slate-600">
                We guide enterprises from curiosity to clarity with structured
                adoption roadmaps.
              </p>
              <ul className="mt-5 space-y-3 text-slate-700 text-sm">
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Use Case Discovery & ROI Modeling</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>MVP Roadmaps with success criteria</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>De‑Risked Adoption for governance</span>
                </li>
              </ul>
              <p className="mt-6 font-semibold text-slate-900">
                Outcome: Clear, executable AI adoption plans.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 md:p-8 border border-slate-200 shadow-soft">
              <div className="h-10 w-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                <IconSettings size={20} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                AI Engineering
              </h3>
              <p className="mt-2 text-slate-600">
                Building the technical foundation for reliable, scalable AI.
              </p>
              <ul className="mt-5 space-y-3 text-slate-700 text-sm">
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Agentic Platforms & Voice Agents</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Predictive AI and Agentic RAG</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Custom LLMs for specific needs</span>
                </li>
              </ul>
              <p className="mt-6 font-semibold text-slate-900">
                Outcome: Production‑ready, secure, and scalable AI.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 md:p-8 border border-slate-200 shadow-soft">
              <div className="h-10 w-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                <IconBuildingFactory size={20} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                Industry‑Specific Services
              </h3>
              <p className="mt-2 text-slate-600">
                Deep expertise in regulated and operationally complex domains.
              </p>
              <ul className="mt-5 space-y-3 text-slate-700 text-sm">
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Healthcare: Clinical insights, claims automation</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Transportation: Predictive scheduling</span>
                </li>
                <li className="flex gap-3">
                  <IconCircleCheck size={16} className="text-teal-600" />
                  <span>Enterprise Ops: Knowledge copilots</span>
                </li>
              </ul>
              <p className="mt-6 font-semibold text-slate-900">
                Outcome: Tailored AI that understands your challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise section */}
      <section className="bg-white py-24 min-h-screen border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900">
            Enterprise‑Ready AI Platforms
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-slate-600 text-lg">
            We don’t just advise—we deliver. Our flagship Brightcone Platform
            provides the secure foundation, while our product suite solves
            specific business challenges.
          </p>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {/* Bright Bot */}
            <div>
              <IconSettings size={28} color="red" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Bot – AI Help Desk
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                AI‑powered help desk for instant responses, automated reports,
                and integrated workflows.
              </p>
            </div>

            {/* Bright Insights */}
            <div>
              <IconChartBar size={28} color="green" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Insights – Document Intelligence
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                Summarize research, SOPs, and reports in seconds and extract key
                insights.
              </p>
            </div>

            {/* Bright Connect */}
            <div>
              <IconUsers size={28} color="blue" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Connect – AI Contact Center
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                Omnichannel AI for employee, customer, and patient engagement
                across voice, chat, and email.
              </p>
            </div>

            {/* Bright Predict */}
            <div>
              <IconFileDescription size={28} color="purple" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Predict – Workforce Forecasting
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                Anticipate workforce needs, reduce attrition, and right‑size
                staffing with precision.
              </p>
            </div>

            {/* Bright Schedule */}
            <div>
              <IconBulb size={28} color="yellow" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Schedule – AI‑Driven Scheduling
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                Smart scheduling to optimize resource usage, reduce no‑shows, and
                cut administrative burden.
              </p>
            </div>

            {/* Bright Notes */}
            <div>
              <IconWindmill size={28} color="lightgreen" />
              <h3 className="mt-3 font-semibold text-slate-900 text-xl">
                Bright Notes – Clinical Assistant
              </h3>
              <p className="mt-2 leading-6 text-slate-600 text-base">
                AI assistant for clinicians to automate notes, dictation, and
                summaries, reducing burnout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Secure Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900">
            Secure, Flexible, and Integrated
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-slate-600 text-lg">
            Brightcone works across your enterprise stack without rip-and-replace,
            integrating seamlessly with the tools your teams already rely on.
          </p>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {/* 1. Cloud Infrastructure */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconCloudComputing size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Cloud Infrastructure
              </h3>
              <p className="mt-1 text-sm text-slate-500">AWS · Azure · GCP</p>
            </div>

            {/* 2. Identity & Security */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconId size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Identity & Security
              </h3>
              <p className="mt-1 text-sm text-slate-500">Okta · Azure AD</p>
            </div>

            {/* 3. AI Governance */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconBrain size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                AI Governance
              </h3>
              <p className="mt-1 text-sm text-slate-500">Polygrat</p>
            </div>

            {/* 4. Applications */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconClipboardList size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Applications
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                ServiceNow · Salesforce
              </p>
            </div>

            {/* 5. Collaboration */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconUsers size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Collaboration
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Teams · Slack · Outlook
              </p>
            </div>

            {/* 6. Multi-Model AI */}
            <div>
              <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                <IconRobot size={32} color="black" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Multi-Model AI
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                UX Pilot AI · UX Pilot · Gemini
              </p>
            </div>
          </div>
        </div>
      </section>

       {/* Why Choose Brightcone */}
       <section className="py-24">
         <div className="max-w-7xl mx-auto px-6">
           <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900">Why Choose Brightcone</h2>

           <div className="max-w-xl mx-auto mt-12 space-y-6">
             {/* Card 1 */}
             <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
               <div className="font-semibold text-slate-900">Enterprise‑Grade security & compliance</div>
               <p className="mt-2 text-sm text-slate-600 leading-6">
                 Role‑Based Access Control (RBAC) with tenant isolation. Built‑in PII/PHI redaction and encrypted memory. Audit logging and observability aligned with enterprise standards.
               </p>
             </div>

             {/* Card 2 */}
             <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
               <div className="font-semibold text-slate-900">ROI in 90 Days</div>
               <p className="mt-2 text-sm text-slate-600 leading-6">
                 Our agile delivery approach focuses on rapid prototyping and iterative deployment, ensuring you see measurable business value in the first quarter.
               </p>
             </div>

             {/* Card 3 */}
             <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
               <div className="font-semibold text-slate-900">Outcome‑oriented Methodology</div>
               <p className="mt-2 text-sm text-slate-600 leading-6">
                 We begin with your business goals and work backward, ensuring every AI solution is tied to a clear, measurable outcome that matters to your bottom line.
               </p>
             </div>

             {/* Final row with CTA */}
             <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 flex items-center justify-between">
               <span className="text-sm text-slate-700">Still have questions?</span>
               <a
                 href="#"
                 className="inline-flex items-center rounded-md border border-black px-4 py-2 text-sm text-black"
               >
                 Talk to an Expert
                 <span className="ml-2">→</span>
               </a>
             </div>
           </div>
         </div>
       </section>

      

      {/* Proof of Impact section*/}
      <section className="py-24">
         <div className="max-w-5xl mx-auto px-6">
           <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900">Proof of Impact & Our Delivery Approach</h2>
           <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 text-base">
             From Fortune 500s to innovators, our clients trust us to turn AI potential into tangible results. Here's how we deliver impact in just 90 days.
           </p>

           {/* Card with top-left glow */}
           <div className="relative mt-10">
             {/* orange-yellow blur glow behind card */}
             <div
               aria-hidden="true"
               className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-gradient-to-tr from-orange-400 to-yellow-300 opacity-60 blur-3xl"
             />

             <div className="relative z-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft">
               <div className="md:flex items-center gap-8">
                 {/* Avatar */}
                 <img
                   className="w-36 h-36 md:w-40 md:h-40 rounded-xl object-cover ring-1 ring-slate-200 mx-auto md:mx-0"
                   src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=300&auto=format&fit=crop"
                   alt="client"
                 />

                 {/* Quote */}
                 <div className="mt-6 md:mt-0 text-slate-700">
                   <p className="leading-7">
                     "Brightcone's AI platform transformed our clinical documentation process, reducing physician burnout by 30% and allowing our teams to focus on what matters most—patient care. Their 90‑day delivery was not just a promise; it was a reality."
                   </p>
                   <div className="mt-5 text-sm text-slate-500">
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


      {/* Impact CTA Banner */}
      <section className="py-16">
         <div className="max-w-7xl mx-auto px-6">
           <div className="relative overflow-hidden rounded-3xl bg-[#2b7a7a] text-white px-6 py-16 md:py-20 md:px-16 shadow-soft">
             {/* decorative rings (4) */}
             <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
               {/* top-left ring */}
               <div className="absolute left-[150px] top-[-100px] h-[180px] w-[180px] rounded-full border-[32px] border-white/20" />
               {/* top-right ring */}
               <div className="absolute right-[150px] top-[-100px] h-[180px] w-[180px] rounded-full border-[32px] border-white/20" />
               {/* bottom-left ring */}
               <div className="absolute left-[150px] bottom-[-100px] h-[180px] w-[180px] rounded-full border-[32px] border-white/20" />
               {/* bottom-right ring */}
               <div className="absolute right-[50px] bottom-[-100px] h-[180px] w-[180px] rounded-full border-[32px] border-white/20" />
             </div>

             <div className="relative z-10 max-w-3xl mx-auto text-center">
               <h2 className="text-3xl md:text-5xl font-bold">Let’s Turn AI Into Impact.</h2>
               <p className="mt-4 text-base md:text-lg text-white/90">
                 Brightcone partners with enterprises to deliver clarity, focus, and outcomes—
                 moving beyond pilots to scale with confidence.
               </p>

               <div className="mt-8 flex items-center justify-center gap-4">
                 <a
                   href="#"
                   className="inline-flex items-center rounded-md bg-[#0fb492] px-6 md:px-8 py-2.5 text-sm md:text-base font-medium text-white"
                 >
                   Book a Demo
                 </a>
                 <a
                   href="#"
                   className="inline-flex items-center rounded-md bg-white backdrop-blur px-6 md:px-8 py-2.5 text-sm md:text-base font-medium text-black border border-black"
                 >
                   Contact us
                 </a>
               </div>
             </div>
           </div>
         </div>
       </section>

      <section className="bg-gray-900 text-white pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 justify-between">
            {/* Brand + tagline + socials */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 bg-teal-600 rounded" />
                <span className="font-semibold tracking-wide">BRIGHTCONE</span>
              </div>
              <p className="text-gray-400 mb-6">“Clarity. Focus. Impact.”</p>

              <div className="flex items-center gap-3">
                {/* YouTube */}
                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
  <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>
</svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700"
                >
                   <svg fill="#ffffff"  version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="16" height="16">

<g id="7935ec95c421cee6d86eb22ecd125aef">

<path d="M116.504,500.219V170.654H6.975v329.564H116.504
		L116.504,500.219z M61.751,125.674c38.183,0,61.968-25.328,61.968-56.953c-0.722-32.328-23.785-56.941-61.252-56.941
		C24.994,11.781,0.5,36.394,0.5,68.722c0,31.625,23.772,56.953,60.53,56.953H61.751L61.751,125.674z M177.124,500.219
		c0,0,1.437-298.643,0-329.564H286.67v47.794h-0.727c14.404-22.49,40.354-55.533,99.44-55.533
		c72.085,0,126.116,47.103,126.116,148.333v188.971H401.971V323.912c0-44.301-15.848-74.531-55.497-74.531
		c-30.254,0-48.284,20.38-56.202,40.08c-2.897,7.012-3.602,16.861-3.602,26.711v184.047H177.124L177.124,500.219z">

</path>

</g>

</svg>
                </a>
                {/* X */}
                <a
                  href="#"
                  aria-label="X"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700"
                >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
  <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
</svg>
                </a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">Solutions</a></li>
                <li><a href="#" className="hover:text-white">Products</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Case studies</a></li>
                <li><a href="#" className="hover:text-white">Eco system</a></li>
                <li><a href="#" className="hover:text-white">Insights</a></li>
              </ul>
            </div>

            {/* About */}
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400">©Brightcone 2024. All rights reserved</p>
          </div>
        </div>
      </section>


    </div>
  )
}

export default App