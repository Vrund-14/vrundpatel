import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, AlertCircle, Users, Clock, Lightbulb, Search, Layout, Smartphone, ChevronDown, ChevronUp } from 'lucide-react';

const ViaRailCaseStudy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <header className="bg-[#FFD200] text-black pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center text-black font-bold mb-8 hover:opacity-70 transition-opacity">
            <ArrowLeft size={20} className="mr-2" /> Back to Portfolio
          </Link>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none uppercase">
                VIA RAIL
                <span className="block text-4xl md:text-5xl font-bold mt-2 tracking-normal normal-case opacity-90">
                  Capstone Project
                </span>
              </h1>
              <div className="w-24 h-2 bg-black mb-8"></div>
              <p className="text-xl md:text-2xl font-medium max-w-lg leading-relaxed">
                Reimagining the Canadian train travel booking experience through improved accessibility, transparency, and user flow.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-none border-l-4 border-black">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">Team</h3>
                  <ul className="font-bold text-lg space-y-1">
                    <li>Vrund Patel</li>
                    <li>Gurjot Singh</li>
                    <li>Harshiv Bharatia</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">Role</h3>
                  <p className="font-bold text-lg">UX/UI Designer</p>
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">Timeline</h3>
                  <p className="font-bold text-lg">10 Weeks</p>
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">Tools</h3>
                  <p className="font-bold text-lg">Figma, Miro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ------------------- EXECUTIVE SUMMARY ------------------- */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-4xl font-black mb-12 uppercase tracking-tight">Project Overview</h2>
        
        <div className="prose prose-lg prose-neutral max-w-none mb-16">
          <p className="text-xl leading-relaxed text-neutral-600">
            We conducted a <strong>Competitive and Heuristic Analysis</strong> of VIA Rail's ticket booking journey to identify weak points that disrupted user flow and experience. Our research focused on understanding user behavior and uncovering opportunities for improvement.
          </p>
          <p className="text-xl leading-relaxed text-neutral-600 mt-6">
            Based on our findings, we redesigned specific segments of the booking journey to address issues such as <strong>poor filtering options, confusing labels, and limited connectivity details</strong>. The updated prototype simplifies the booking process, enhances navigation, and provides clearer journey information.
          </p>
        </div>

        <div className="bg-neutral-50 p-8 border-l-4 border-[#FFD200]">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Lightbulb className="mr-3 text-[#D81F2A]" /> Key Improvements
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <Check className="mr-3 text-green-600 flex-shrink-0 mt-1" size={18} />
              <span><strong>Streamlined Filtering:</strong> Users can now quickly find trains that suit their preferences.</span>
            </li>
            <li className="flex items-start">
              <Check className="mr-3 text-green-600 flex-shrink-0 mt-1" size={18} />
              <span><strong>Clearer Navigation:</strong> The booking journey is simplified, guiding users effortlessly.</span>
            </li>
            <li className="flex items-start">
              <Check className="mr-3 text-green-600 flex-shrink-0 mt-1" size={18} />
              <span><strong>Enhanced Connectivity Details:</strong> Comprehensive info on connections, platforms, and luggage.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------- PROBLEM SPACE ------------------- */}
      <section className="bg-neutral-900 text-white py-24 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[#FFD200] font-black text-sm uppercase tracking-widest mb-4">The Challenge</h2>
            <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
              Designing for the Modern Train Traveler
            </h3>
            <p className="text-xl text-neutral-300 leading-relaxed border-l-2 border-[#FFD200] pl-6">
              "How might we simplify the ticket booking process, provide critical journey details, and empower users with flexibility in their travel plans?"
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
              <h4 className="font-bold text-lg mb-2 text-[#FFD200]">Business Goals</h4>
              <ul className="space-y-2 text-neutral-300 text-sm">
                <li>• User Acquisition via reward systems & incentives.</li>
                <li>• Brand Expansion through improved customer satisfaction.</li>
                <li>• Revenue Generation optimization.</li>
              </ul>
            </div>
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
              <h4 className="font-bold text-lg mb-2 text-[#FFD200]">Competitor Analysis</h4>
              <p className="text-neutral-300 text-sm mb-4">Studied <strong>National Rail</strong> and <strong>Rail Ninja</strong> for best practices.</p>
              <div className="flex space-x-4">
                 <div className="px-3 py-1 bg-white text-black text-xs font-bold uppercase rounded">National Rail</div>
                 <div className="px-3 py-1 bg-white text-black text-xs font-bold uppercase rounded">Rail Ninja</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- RESEARCH & DISCOVERY ------------------- */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-black mb-16 uppercase tracking-tight text-center">Research & Discovery</h2>

        {/* Heuristics */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-8 border-b-4 border-[#FFD200] inline-block pb-2">Heuristic Evaluation Issues</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-red-50 p-6 rounded-lg border border-red-100">
              <div className="flex items-center mb-4 text-[#D81F2A]">
                <AlertCircle className="mr-2" />
                <span className="font-bold uppercase text-xs tracking-wider">Severity: Major</span>
              </div>
              <h4 className="font-bold text-lg mb-3">Missing Connection Info</h4>
              <p className="text-sm text-neutral-600">When booking journeys with connections, key details like train numbers and platform changes were completely missing.</p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border border-red-100">
              <div className="flex items-center mb-4 text-[#D81F2A]">
                 <AlertCircle className="mr-2" />
                 <span className="font-bold uppercase text-xs tracking-wider">Severity: Major</span>
              </div>
              <h4 className="font-bold text-lg mb-3">Lack of Journey Summary</h4>
              <p className="text-sm text-neutral-600">Users had no quick glimpse/summary of the travel journey before booking, forcing them to recall details.</p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border border-red-100">
               <div className="flex items-center mb-4 text-[#D81F2A]">
                 <AlertCircle className="mr-2" />
                 <span className="font-bold uppercase text-xs tracking-wider">Severity: Major</span>
              </div>
              <h4 className="font-bold text-lg mb-3">Ambiguous Filtering</h4>
              <p className="text-sm text-neutral-600">Poor filtering options and confusing labels made it difficult for users to sort by price or duration effectively.</p>
            </div>
          </div>
        </div>

        {/* Persona */}
        <div className="bg-neutral-100 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-12 items-start">
             <div className="w-full md:w-1/3 text-center md:text-left">
                <div className="w-32 h-32 bg-neutral-300 rounded-full mx-auto md:mx-0 mb-6 flex items-center justify-center text-4xl">👨‍💻</div>
                <h3 className="text-2xl font-bold">Rockie</h3>
                <p className="text-neutral-500 font-medium mb-1">Software Engineer, 27</p>
                <p className="text-neutral-500 text-sm">Lives in Ottawa • Frequent Flyer</p>
             </div>
             <div className="w-full md:w-2/3">
                <h4 className="text-xl font-bold mb-6">User Needs & Behaviors</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-bold text-sm uppercase text-neutral-400 mb-2">Pain Points</h5>
                    <ul className="list-disc pl-4 space-y-2 text-sm text-neutral-700">
                      <li>Unclear baggage and refund policies.</li>
                      <li>Lack of detailed connection information.</li>
                      <li>Cannot pre-order specific food preferences.</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase text-neutral-400 mb-2">Goals</h5>
                    <ul className="list-disc pl-4 space-y-2 text-sm text-neutral-700">
                      <li>Values comfort and convenience.</li>
                      <li>Seeks amenities like window seats.</li>
                      <li>Wants a streamlined booking process.</li>
                    </ul>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ------------------- THE SOLUTION ------------------- */}
      <section className="bg-white py-24 px-4 border-t border-neutral-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <span className="bg-[#FFD200] px-4 py-2 font-bold text-xs uppercase tracking-widest rounded-full">High Fidelity Prototype</span>
            <h2 className="text-4xl md:text-5xl font-black mt-6 mb-4">The Redesign</h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">A visual comparison of the booking experience before and after our intervention.</p>
          </div>

          {/* SCREEN 1: FILTERING & SUMMARY */}
          <div className="mb-32">
            <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
               <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shrink-0">1</div>
               <div>
                 <h3 className="text-3xl font-bold mb-2">Detailed Timetable & Filtering</h3>
                 <p className="text-neutral-600 text-lg max-w-2xl">
                   <strong>The Problem:</strong> The original platform lacked a summary feature and had ambiguous filter options.<br/>
                   <strong>The Fix:</strong> Added a "quick stats" summary bar (Shortest, Longest, Earliest) and robust dropdown filters.
                 </p>
               </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 bg-neutral-50 p-8 rounded-2xl border border-neutral-200">
               {/* Before Representation */}
               <div className="space-y-4">
                 <span className="text-xs font-black text-red-500 uppercase tracking-widest">Before</span>
                 <div className="bg-white shadow-md rounded-lg overflow-hidden border border-neutral-200 font-sans opacity-90 h-full min-h-[400px]">
                    {/* Mock Header (Blurred/Simplified) */}
                    <div className="bg-neutral-50 border-b border-neutral-100 p-3 flex justify-between items-center text-[10px] text-neutral-400">
                       <div className="font-bold">TORONTO ↔ MONTREAL</div>
                       <div className="flex space-x-2">
                          <span>Dec 19</span>
                          <span>Edit</span>
                       </div>
                    </div>

                    {/* Old Date Strip */}
                    <div className="flex justify-between items-center border-b border-neutral-200 bg-white">
                        <div className="p-2 text-neutral-300"><ChevronDown size={12} className="rotate-90"/></div>
                        <div className="flex flex-grow justify-around py-2">
                            <div className="text-center opacity-50">
                                <div className="text-[10px] text-neutral-500">Dec 17</div>
                                <div className="text-xs font-bold text-neutral-700">$194</div>
                            </div>
                             <div className="text-center opacity-50">
                                <div className="text-[10px] text-neutral-500">Dec 18</div>
                                <div className="text-xs font-bold text-neutral-700">$215</div>
                            </div>
                            <div className="text-center bg-[#FFF9C4] px-3 py-1 rounded -my-1 border-b-2 border-[#FFD200]">
                                <div className="text-[10px] text-black font-bold">Dec 19</div>
                                <div className="text-sm font-bold text-black">$233</div>
                            </div>
                             <div className="text-center opacity-50">
                                <div className="text-[10px] text-neutral-500">Dec 20</div>
                                <div className="text-xs font-bold text-neutral-700">$249</div>
                            </div>
                             <div className="text-center opacity-50">
                                <div className="text-[10px] text-neutral-500">Dec 21</div>
                                <div className="text-xs font-bold text-neutral-700">$285</div>
                            </div>
                        </div>
                        <div className="p-2 text-neutral-300"><ChevronDown size={12} className="-rotate-90"/></div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6">
                        {/* Title */}
                       <div className="flex items-center space-x-2 mb-2">
                          <div className="h-px bg-neutral-200 flex-grow"></div>
                          <h4 className="text-lg font-bold text-neutral-800">Select departure</h4>
                          <div className="h-px bg-neutral-200 flex-grow"></div>
                       </div>
                       <p className="text-center text-neutral-400 mb-6 text-xs">Results for Thursday, December 19, 2024</p>

                       {/* Old Filter Links */}
                       <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs mb-8 border-b border-neutral-100 pb-3">
                          <span className="text-neutral-400">Sort by :</span>
                          <span className="font-bold text-black border-b-2 border-[#FFD200]">Departure time</span>
                          <span className="text-blue-600 hover:underline">Price</span>
                          <span className="text-blue-600 hover:underline">Duration</span>
                          <span className="text-blue-600 hover:underline">Arrival time</span>
                       </div>

                       {/* Missing Summary - Just Empty Space or Generic List */}
                       <div className="space-y-3 opacity-30 pointer-events-none select-none">
                          <div className="border border-neutral-200 bg-neutral-50 p-3 rounded flex justify-between items-center">
                              <div className="space-y-2">
                                  <div className="h-3 w-16 bg-neutral-300 rounded"></div>
                                  <div className="h-2 w-24 bg-neutral-200 rounded"></div>
                              </div>
                              <div className="h-4 w-12 bg-neutral-300 rounded"></div>
                          </div>
                          <div className="border border-neutral-200 bg-neutral-50 p-3 rounded flex justify-between items-center">
                              <div className="space-y-2">
                                  <div className="h-3 w-16 bg-neutral-300 rounded"></div>
                                  <div className="h-2 w-24 bg-neutral-200 rounded"></div>
                              </div>
                              <div className="h-4 w-12 bg-neutral-300 rounded"></div>
                          </div>
                          <div className="text-center text-xs text-neutral-400 mt-4 italic">
                            (No summary dashboard)
                          </div>
                       </div>
                    </div>
                 </div>
               </div>

               {/* After Representation - Implementing Desktop-1 Screenshot Design */}
               <div className="space-y-4">
                 <span className="text-xs font-black text-green-600 uppercase tracking-widest">After</span>
                 <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-neutral-200 font-sans">
                    
                    {/* Summary Cards (New) */}
                    <div className="p-4 bg-neutral-50 border-b border-neutral-100 grid grid-cols-3 gap-2">
                       <div className="bg-white border-2 border-[#FFD200] rounded p-2 text-center shadow-sm">
                          <div className="text-[10px] text-neutral-500 uppercase tracking-wide">Shortest</div>
                          <div className="font-bold text-neutral-900">7h 15m</div>
                       </div>
                       <div className="bg-white border border-neutral-200 rounded p-2 text-center shadow-sm">
                          <div className="text-[10px] text-neutral-500 uppercase tracking-wide">Cheapest</div>
                          <div className="font-bold text-neutral-900">$55</div>
                       </div>
                       <div className="bg-white border border-neutral-200 rounded p-2 text-center shadow-sm">
                          <div className="text-[10px] text-neutral-500 uppercase tracking-wide">Earliest</div>
                          <div className="font-bold text-neutral-900">6:35 pm</div>
                       </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="p-4">
                       
                       {/* Filters Row (Buttons Style) */}
                       <div className="flex flex-wrap items-center gap-2 text-xs mb-6">
                          <button className="flex items-center bg-neutral-100 hover:bg-neutral-200 px-3 py-2 rounded font-medium text-neutral-700">
                             Departure <ChevronDown size={14} className="ml-1"/>
                          </button>
                          <button className="flex items-center bg-neutral-100 hover:bg-neutral-200 px-3 py-2 rounded font-medium text-neutral-700">
                             Price <ChevronDown size={14} className="ml-1"/>
                          </button>
                           <button className="flex items-center bg-[#FFD200] hover:bg-[#e6bd00] px-3 py-2 rounded font-bold text-black shadow-sm">
                             Other Options
                          </button>
                       </div>

                       {/* List Content Mockup */}
                       <div className="space-y-3">
                            {/* Result 1 */}
                           <div className="border border-neutral-200 rounded-lg p-3 hover:border-[#FFD200] transition-colors cursor-pointer bg-white">
                               <div className="flex justify-between items-center mb-2">
                                   <span className="font-bold text-lg">08:32</span>
                                   <div className="h-px bg-neutral-200 w-16 mx-2 relative">
                                       <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-neutral-400 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                                   </div>
                                   <span className="font-bold text-lg">13:25</span>
                               </div>
                               <div className="flex justify-between text-xs text-neutral-500">
                                   <span>4h 53m</span>
                                   <span className="font-bold text-black">$89</span>
                               </div>
                           </div>
                            {/* Result 2 */}
                           <div className="border border-neutral-200 rounded-lg p-3 hover:border-[#FFD200] transition-colors cursor-pointer bg-white">
                               <div className="flex justify-between items-center mb-2">
                                   <span className="font-bold text-lg">10:45</span>
                                   <div className="h-px bg-neutral-200 w-16 mx-2 relative">
                                        <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-neutral-400 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                                   </div>
                                   <span className="font-bold text-lg">15:30</span>
                               </div>
                               <div className="flex justify-between text-xs text-neutral-500">
                                   <span>4h 45m</span>
                                   <span className="font-bold text-black">$95</span>
                               </div>
                           </div>
                       </div>
                    </div>

                 </div>
               </div>
            </div>
          </div>

          {/* SCREEN 2: CONNECTION DETAILS */}
          <div className="mb-32">
            <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
               <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shrink-0">2</div>
               <div>
                 <h3 className="text-3xl font-bold mb-2">Transparent Connection Info</h3>
                 <p className="text-neutral-600 text-lg max-w-2xl">
                   <strong>The Problem:</strong> Vital info like train numbers and platform changes was missing for connecting trips.<br/>
                   <strong>The Fix:</strong> A breakdown view showing platform wait times, luggage requirements, and specific train numbers.
                 </p>
               </div>
            </div>

            <div className="bg-neutral-900 p-8 rounded-2xl text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD200] opacity-10 rounded-full blur-[80px]"></div>
               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="flex flex-col justify-center">
                     <h4 className="text-[#FFD200] font-bold mb-4 uppercase text-sm tracking-widest">Enhanced UI Feature</h4>
                     <ul className="space-y-4">
                        <li className="flex items-center"><Check size={16} className="text-[#FFD200] mr-3"/> Platform Numbers Visible</li>
                        <li className="flex items-center"><Check size={16} className="text-[#FFD200] mr-3"/> Layover Duration Clearly Marked</li>
                        <li className="flex items-center"><Check size={16} className="text-[#FFD200] mr-3"/> Luggage Transfer Warnings</li>
                     </ul>
                  </div>
                  <div className="bg-white text-black rounded-lg p-6 shadow-2xl max-w-sm mx-auto w-full">
                     {/* Mock Connection Card */}
                     <div className="flex justify-between items-center mb-6">
                        <div>
                           <div className="text-xs text-neutral-500 font-bold">TRTO</div>
                           <div className="text-2xl font-black">06:32</div>
                        </div>
                        <div className="flex flex-col items-center px-4 w-full">
                           <div className="text-xs text-neutral-400 mb-1">9hr 40m</div>
                           <div className="w-full h-0.5 bg-neutral-300 relative">
                              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-black rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                           </div>
                           <div className="text-[10px] font-bold bg-neutral-100 px-2 py-1 rounded mt-2">1 Connection</div>
                        </div>
                        <div className="text-right">
                           <div className="text-xs text-neutral-500 font-bold">QBEC</div>
                           <div className="text-2xl font-black">16:12</div>
                        </div>
                     </div>
                     
                     {/* Expanded Details */}
                     <div className="bg-yellow-50 p-4 rounded border border-yellow-200 text-xs space-y-3">
                        <div className="flex justify-between">
                           <span className="font-bold">Train 60</span>
                           <span className="text-neutral-500">Platform 1</span>
                        </div>
                        <div className="pl-2 border-l-2 border-[#FFD200]">
                           <div className="font-bold text-neutral-800">Change to Platform 2 at Montreal</div>
                           <div className="text-neutral-500">Wait time: 55 mins</div>
                        </div>
                        <div className="flex justify-between">
                           <span className="font-bold">Train 24</span>
                           <span className="text-neutral-500">Platform 2</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* SCREEN 3: FARE SELECTION */}
          <div>
            <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
               <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shrink-0">3</div>
               <div>
                 <h3 className="text-3xl font-bold mb-2">Visual Fare Selection</h3>
                 <p className="text-neutral-600 text-lg max-w-2xl">
                   <strong>The Problem:</strong> Text-heavy descriptions made it hard to compare Economy vs Business.<br/>
                   <strong>The Fix:</strong> Introduced imagery of the interior/seats and added customer ratings for social proof.
                 </p>
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="border border-neutral-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                   <div className="h-40 bg-neutral-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center text-neutral-400 font-medium">Economy Image</div>
                   </div>
                   <div className="p-6">
                      <div className="flex justify-between items-center mb-2">
                         <h4 className="font-bold text-lg">Escape</h4>
                         <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-bold">Budget</span>
                      </div>
                      <div className="text-yellow-500 text-xs mb-4">★★★★☆ 4.2</div>
                      <ul className="text-xs space-y-2 text-neutral-500 mb-6">
                         <li>✕ Non-refundable</li>
                         <li>✓ 1 carry-on item</li>
                      </ul>
                      <button className="w-full py-3 bg-[#FFD200] font-bold text-black rounded hover:bg-[#e6bd00] transition-colors">Select $208</button>
                   </div>
                </div>

                {/* Card 2 */}
                <div className="border-2 border-[#FFD200] rounded-xl overflow-hidden shadow-md transform md:-translate-y-4 bg-white relative z-10">
                   <div className="bg-[#FFD200] text-center text-xs font-bold py-1">RECOMMENDED</div>
                   <div className="h-40 bg-neutral-800 relative">
                      <div className="absolute inset-0 flex items-center justify-center text-neutral-400 font-medium">Economy Plus Image</div>
                   </div>
                   <div className="p-6">
                      <div className="flex justify-between items-center mb-2">
                         <h4 className="font-bold text-lg">Economy Plus</h4>
                         <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-bold">Best Value</span>
                      </div>
                      <div className="text-yellow-500 text-xs mb-4">★★★★★ 4.8</div>
                      <ul className="text-xs space-y-2 text-neutral-500 mb-6">
                         <li>✓ Exchangeable</li>
                         <li>✓ Standard seat selection</li>
                      </ul>
                      <button className="w-full py-3 bg-black font-bold text-white rounded hover:bg-neutral-800 transition-colors">Select $228</button>
                   </div>
                </div>

                {/* Card 3 */}
                <div className="border border-neutral-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                   <div className="h-40 bg-neutral-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center text-neutral-400 font-medium">Business Image</div>
                   </div>
                   <div className="p-6">
                      <div className="flex justify-between items-center mb-2">
                         <h4 className="font-bold text-lg">Business</h4>
                         <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded font-bold">Luxury</span>
                      </div>
                      <div className="text-yellow-500 text-xs mb-4">★★★★★ 5.0</div>
                      <ul className="text-xs space-y-2 text-neutral-500 mb-6">
                         <li>✓ Fully refundable</li>
                         <li>✓ Meal included</li>
                      </ul>
                      <button className="w-full py-3 bg-[#FFD200] font-bold text-black rounded hover:bg-[#e6bd00] transition-colors">Select $418</button>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- REFLECTIONS ------------------- */}
      <section className="bg-neutral-50 py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12">Final Reflections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
             <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-4">What I Learned</h3>
                <p className="text-neutral-600 leading-relaxed">
                   This project reinforced the value of <strong>user-centered design</strong>. By focusing on detailed heuristic analysis, we uncovered that "minimalism" often came at the cost of "clarity" in the original app. I learned to balance aesthetic reduction with informational density.
                </p>
             </div>
             <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-4">Next Steps</h3>
                <ul className="space-y-3 text-neutral-600">
                   <li className="flex items-start"><span className="mr-2 text-[#FFD200] font-bold">1.</span> Ensure full WCAG accessibility compliance.</li>
                   <li className="flex items-start"><span className="mr-2 text-[#FFD200] font-bold">2.</span> Collaborate with developers to check technical feasibility of real-time platform data.</li>
                   <li className="flex items-start"><span className="mr-2 text-[#FFD200] font-bold">3.</span> Define KPIs to measure success (e.g., booking time reduction).</li>
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* ------------------- FOOTER NAV ------------------- */}
      <div className="bg-black py-12 text-center">
         <p className="text-neutral-500 mb-4 text-sm">Thank you for scrolling</p>
         <Link to="/" className="inline-block bg-[#FFD200] text-black font-bold px-8 py-4 rounded-full hover:bg-white transition-colors">
            View Other Projects
         </Link>
      </div>

    </div>
  );
};

export default ViaRailCaseStudy;