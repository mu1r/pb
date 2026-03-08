import { useState } from "react";

const statCards = [
  { label: "Active Projects", value: "8", icon: "🏗️", delta: "+1 this week" },
  { label: "Quotes Awaiting Approval", value: "5", icon: "📋", delta: "$214k pending" },
  { label: "Team on Site Today", value: "11", icon: "👷", delta: "2 unavailable" },
  { label: "Projected Margin", value: "$42.5k", icon: "📈", delta: "This month" },
];

const projectRows = [
  { name: "Smith Renovation", stage: "Framing", due: "12 Mar", team: 3, status: "on-track" },
  { name: "Jones Extension", stage: "Electrical Rough-in", due: "15 Mar", team: 2, status: "at-risk" },
  { name: "Coastal Duplex", stage: "Painting", due: "18 Mar", team: 4, status: "on-track" },
  { name: "Harris Decking", stage: "Final Inspection", due: "20 Mar", team: 2, status: "pending" },
];

const quoteSummary = [
  { title: "Draft Quotes", count: 4, amount: "$126k", color: "#64748b" },
  { title: "Sent — Awaiting Approval", count: 6, amount: "$214k", color: "#f59e0b" },
  { title: "Approved This Month", count: 9, amount: "$338k", color: "#10b981" },
];

const teamSummary = [
  { title: "On Site", value: 11, meta: "Across 4 active projects", color: "#10b981" },
  { title: "Unavailable", value: 2, meta: "1 sick leave, 1 training", color: "#f59e0b" },
  { title: "Updates Missing", value: 3, meta: "Chase before end of day", color: "#ef4444" },
];

const updatesByDay = [
  {
    day: "Today",
    items: [
      { person: "Jake", initials: "JK", project: "Smith Renovation", note: "Framing complete — 6 photos uploaded.", time: "2:14 PM" },
      { person: "Mia", initials: "MI", project: "Jones Extension", note: "Electrician delayed to Thursday.", time: "11:32 AM", flag: true },
    ],
  },
  {
    day: "Yesterday",
    items: [
      { person: "Liam", initials: "LM", project: "Coastal Duplex", note: "Rain pushed painting back 1 day.", time: "4:05 PM" },
      { person: "Sarah", initials: "SA", project: "Harris Decking", note: "Client walkthrough booked for Friday.", time: "1:48 PM" },
    ],
  },
];

const navItems = [
  { label: "Dashboard", icon: "⊞" },
  { label: "Quotes", icon: "📋" },
  { label: "Projects", icon: "🏗️" },
  { label: "Schedule", icon: "📅" },
  { label: "Team", icon: "👷" },
  { label: "Clients", icon: "👤" },
  { label: "Financials", icon: "💰" },
];

const statusConfig = {
  "on-track": { label: "On Track", bg: "#f0fdf4", text: "#15803d", dot: "#22c55e" },
  "at-risk":  { label: "At Risk",   bg: "#fffbeb", text: "#b45309", dot: "#f59e0b" },
  "pending":  { label: "Pending Sign-off", bg: "#f5f5f4", text: "#57534e", dot: "#a8a29e" },
};

export default function BuilderOSDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .bos{font-family:'DM Sans',sans-serif;}
        .syne{font-family:'Syne',sans-serif;}
        .card{transition:box-shadow .2s,transform .2s;}
        .card:hover{box-shadow:0 4px 20px rgba(0,0,0,.08);transform:translateY(-1px);}
        .tr:hover{background:#fafaf9;}
        .nbtn{transition:all .15s;width:100%;display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:11px;border:none;cursor:pointer;background:transparent;color:#a8a29e;font-size:13px;text-align:left;white-space:nowrap;font-family:'DM Sans',sans-serif;}
        .nbtn:hover{background:#292524!important;color:white!important;}
        .nbtn.active{background:#f59e0b!important;color:#1c1917!important;font-weight:600!important;}
        .qrow:hover{background:#f0efee!important;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        .f1{animation:fadeUp .3s ease .05s both;}
        .f2{animation:fadeUp .3s ease .12s both;}
        .f3{animation:fadeUp .3s ease .18s both;}
        .f4{animation:fadeUp .3s ease .24s both;}
        .f5{animation:fadeUp .3s ease .30s both;}
      `}</style>

      <div className="bos" style={{display:"flex",minHeight:"100vh",background:"#f5f5f4"}}>

        {/* Sidebar */}
        <aside style={{width:sidebarOpen?220:64,flexShrink:0,background:"#1c1917",display:"flex",flexDirection:"column",transition:"width .25s ease",overflow:"hidden",minHeight:"100vh"}}>
          <div style={{padding:"18px 14px",borderBottom:"1px solid #292524",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:34,height:34,borderRadius:9,background:"#f59e0b",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span className="syne" style={{color:"#1c1917",fontWeight:800,fontSize:15}}>B</span>
            </div>
            {sidebarOpen && <span className="syne" style={{color:"white",fontWeight:700,fontSize:16,whiteSpace:"nowrap"}}>BuilderOS</span>}
          </div>
          <nav style={{flex:1,padding:"10px 8px",display:"flex",flexDirection:"column",gap:2}}>
            {navItems.map(item => (
              <button key={item.label} onClick={()=>setActiveNav(item.label)}
                className={`nbtn${activeNav===item.label?" active":""}`}>
                <span style={{fontSize:15,flexShrink:0}}>{item.icon}</span>
                {sidebarOpen && item.label}
              </button>
            ))}
          </nav>
          <button onClick={()=>setSidebarOpen(v=>!v)}
            style={{margin:"0 8px 14px",padding:"7px 11px",borderRadius:9,border:"none",background:"transparent",color:"#57534e",fontSize:12,cursor:"pointer",textAlign:"left",fontFamily:"'DM Sans',sans-serif",transition:"all .15s"}}
            onMouseEnter={e=>{e.currentTarget.style.color="white";e.currentTarget.style.background="#292524";}}
            onMouseLeave={e=>{e.currentTarget.style.color="#57534e";e.currentTarget.style.background="transparent";}}>
            {sidebarOpen?"← Collapse":"→"}
          </button>
        </aside>

        {/* Main */}
        <main style={{flex:1,overflow:"auto",display:"flex",flexDirection:"column"}}>

          {/* Topbar */}
          <div style={{background:"white",borderBottom:"1px solid #e7e5e4",padding:"14px 28px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10}}>
            <div>
              <h1 className="syne" style={{fontSize:19,fontWeight:700,color:"#1c1917"}}>Good morning, Dave 👋</h1>
              <p style={{fontSize:12,color:"#a8a29e",marginTop:2}}>Sunday, 8 March 2026 · 8 active jobs running</p>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <button style={{padding:"7px 14px",borderRadius:9,border:"1px solid #e7e5e4",background:"white",fontSize:12,fontWeight:500,color:"#44403c",cursor:"pointer"}}>+ New Quote</button>
              <button style={{padding:"7px 14px",borderRadius:9,border:"none",background:"#f59e0b",fontSize:12,fontWeight:600,color:"#1c1917",cursor:"pointer"}}>+ New Project</button>
              <div style={{width:34,height:34,borderRadius:"50%",background:"#1c1917",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:12,fontWeight:600}}>D</div>
            </div>
          </div>

          <div style={{padding:"22px 28px",display:"flex",flexDirection:"column",gap:18}}>

            {/* Stat Cards */}
            <div className="f1" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
              {statCards.map(c=>(
                <div key={c.label} className="card" style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",padding:18}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <span style={{fontSize:20}}>{c.icon}</span>
                    <span style={{fontSize:10,color:"#a8a29e",background:"#fafaf9",padding:"2px 7px",borderRadius:5}}>{c.delta}</span>
                  </div>
                  <div className="syne" style={{fontSize:30,fontWeight:800,color:"#1c1917",marginTop:10,lineHeight:1}}>{c.value}</div>
                  <div style={{fontSize:10,color:"#a8a29e",marginTop:4,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.06em"}}>{c.label}</div>
                </div>
              ))}
            </div>

            {/* Projects Table */}
            <div className="f2" style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",overflow:"hidden"}}>
              <div style={{padding:"14px 22px",borderBottom:"1px solid #f5f5f4",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:"#1c1917"}}>Active Projects</div>
                  <div style={{fontSize:11,color:"#a8a29e",marginTop:1}}>Jobs running right now — sorted by due date</div>
                </div>
                <button style={{fontSize:12,color:"#d97706",fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>View all →</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 240px"}}>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                    <thead>
                      <tr style={{background:"#fafaf9"}}>
                        {["Project","Stage","Due","Team","Status"].map(h=>(
                          <th key={h} style={{padding:"9px 18px",textAlign:"left",fontSize:10,fontWeight:600,color:"#a8a29e",textTransform:"uppercase",letterSpacing:"0.06em"}}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {projectRows.map(row=>{
                        const s=statusConfig[row.status];
                        return(
                          <tr key={row.name} className="tr" style={{borderTop:"1px solid #f5f5f4",cursor:"pointer",transition:"background .1s"}}>
                            <td style={{padding:"13px 18px",fontWeight:600,color:"#1c1917"}}>{row.name}</td>
                            <td style={{padding:"13px 18px",color:"#78716c"}}>{row.stage}</td>
                            <td style={{padding:"13px 18px",color:"#78716c"}}>{row.due}</td>
                            <td style={{padding:"13px 18px"}}>
                              <div style={{display:"flex"}}>
                                {Array.from({length:row.team}).map((_,j)=>(
                                  <div key={j} style={{width:24,height:24,borderRadius:"50%",background:"#e7e5e4",border:"2px solid white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#78716c",marginLeft:j>0?-5:0}}>
                                    {["J","M","L","S","T"][j]}
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td style={{padding:"13px 18px"}}>
                              <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:500,background:s.bg,color:s.text}}>
                                <span style={{width:6,height:6,borderRadius:"50%",background:s.dot,display:"inline-block"}}></span>
                                {s.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div style={{borderLeft:"1px solid #f5f5f4",padding:18,display:"flex",flexDirection:"column",gap:10}}>
                  <div style={{fontSize:10,fontWeight:700,color:"#a8a29e",textTransform:"uppercase",letterSpacing:"0.06em"}}>Summary</div>
                  {[{label:"On Track",count:5,color:"#22c55e"},{label:"Needs Attention",count:2,color:"#f59e0b"},{label:"Finishing This Week",count:1,color:"#d6d3d1"}].map(s=>(
                    <div key={s.label} style={{display:"flex",alignItems:"center",gap:9}}>
                      <div style={{width:7,height:7,borderRadius:"50%",background:s.color,flexShrink:0}}></div>
                      <div style={{fontSize:12,color:"#44403c",flex:1}}>{s.label}</div>
                      <div className="syne" style={{fontSize:14,fontWeight:700,color:"#1c1917"}}>{s.count}</div>
                    </div>
                  ))}
                  <div style={{marginTop:6,paddingTop:12,borderTop:"1px solid #f5f5f4"}}>
                    <div style={{fontSize:11,color:"#a8a29e",marginBottom:8}}>Harris Decking due Friday</div>
                    <button style={{width:"100%",padding:"7px 10px",borderRadius:9,border:"none",background:"#1c1917",color:"white",fontSize:11,fontWeight:500,cursor:"pointer"}}>Final sign-off checklist →</button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-col row */}
            <div className="f3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>

              {/* Quotes */}
              <div style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",padding:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:600,color:"#1c1917"}}>Quotes</div>
                  <button style={{fontSize:11,color:"#d97706",fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>View all →</button>
                </div>
                {quoteSummary.map(item=>(
                  <div key={item.title} className="qrow" style={{display:"flex",alignItems:"center",gap:10,padding:10,borderRadius:10,background:"#fafaf9",marginBottom:6,cursor:"pointer",transition:"background .15s"}}>
                    <div style={{flex:1}}>
                      <div style={{fontSize:10,color:"#a8a29e",fontWeight:500}}>{item.title}</div>
                      <div className="syne" style={{fontSize:17,fontWeight:700,color:"#1c1917",marginTop:1}}>{item.amount}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div className="syne" style={{fontSize:22,fontWeight:800,color:item.color}}>{item.count}</div>
                      <div style={{fontSize:9,color:"#a8a29e"}}>jobs</div>
                    </div>
                  </div>
                ))}
                <button style={{marginTop:4,width:"100%",padding:"7px",borderRadius:9,border:"1.5px dashed #d6d3d1",background:"none",fontSize:11,color:"#a8a29e",cursor:"pointer",fontWeight:500}}>+ Create new quote</button>
              </div>

              {/* Team */}
              <div style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",padding:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:600,color:"#1c1917"}}>Team Today</div>
                  <button style={{fontSize:11,color:"#d97706",fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>Manage →</button>
                </div>
                {teamSummary.map(item=>(
                  <div key={item.title} style={{padding:10,borderRadius:10,background:"#fafaf9",marginBottom:6}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{fontSize:12,fontWeight:500,color:"#44403c"}}>{item.title}</span>
                      <span className="syne" style={{fontSize:22,fontWeight:800,color:"#1c1917"}}>{item.value}</span>
                    </div>
                    <div style={{fontSize:10,color:"#a8a29e",marginTop:1}}>{item.meta}</div>
                    <div style={{marginTop:7,height:4,background:"#e7e5e4",borderRadius:4,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:4,background:item.color,width:`${(item.value/13)*100}%`,transition:"width .8s ease"}}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Financials */}
              <div style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",padding:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:600,color:"#1c1917"}}>Financials Snapshot</div>
                  <button style={{fontSize:11,color:"#d97706",fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>Full report →</button>
                </div>
                <div style={{padding:10,borderRadius:10,background:"#fffbeb",border:"1px solid #fde68a",marginBottom:6}}>
                  <div style={{fontSize:10,color:"#b45309",fontWeight:600}}>⚠ Margin at risk</div>
                  <div style={{fontSize:12,fontWeight:600,color:"#1c1917",marginTop:3}}>Jones Extension</div>
                  <div style={{fontSize:10,color:"#78716c",marginTop:1}}>Electrician delay — review costs</div>
                </div>
                <div style={{padding:10,borderRadius:10,background:"#fafaf9",marginBottom:6}}>
                  <div style={{fontSize:10,color:"#a8a29e"}}>Highest margin project</div>
                  <div style={{fontSize:12,fontWeight:600,color:"#1c1917",marginTop:2}}>Smith Renovation</div>
                </div>
                <div style={{padding:10,borderRadius:10,background:"#fafaf9",marginBottom:6}}>
                  <div style={{fontSize:10,color:"#a8a29e"}}>Accounting</div>
                  <div style={{fontSize:12,fontWeight:600,color:"#059669",marginTop:2}}>✓ Xero connected</div>
                </div>
                <div style={{paddingTop:10,borderTop:"1px solid #f5f5f4",display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:12,color:"#78716c"}}>Month forecast</span>
                  <span className="syne" style={{fontSize:13,fontWeight:700,color:"#1c1917"}}>$42.5k margin</span>
                </div>
              </div>
            </div>

            {/* Team Updates */}
            <div className="f4" style={{background:"white",borderRadius:14,border:"1px solid #e7e5e4",padding:18}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:"#1c1917"}}>Recent Team Updates</div>
                  <div style={{fontSize:11,color:"#a8a29e",marginTop:1}}>What your crew reported from the field</div>
                </div>
                <div style={{display:"flex",gap:7}}>
                  <button style={{fontSize:11,padding:"5px 11px",borderRadius:7,border:"1px solid #e7e5e4",background:"white",color:"#78716c",cursor:"pointer"}}>Filter</button>
                  <button style={{fontSize:11,color:"#d97706",fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>View all →</button>
                </div>
              </div>
              {updatesByDay.map(group=>(
                <div key={group.day} style={{marginBottom:14}}>
                  <div style={{fontSize:9,fontWeight:700,color:"#a8a29e",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:8}}>{group.day}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {group.items.map(item=>(
                      <div key={`${item.person}-${item.project}`} style={{padding:12,borderRadius:11,border:`1px solid ${item.flag?"#fde68a":"#f0efee"}`,background:item.flag?"#fffbeb":"#fafaf9"}}>
                        <div style={{display:"flex",gap:9}}>
                          <div style={{width:30,height:30,borderRadius:"50%",background:"#e7e5e4",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#78716c",flexShrink:0}}>{item.initials}</div>
                          <div style={{flex:1}}>
                            <div style={{display:"flex",justifyContent:"space-between"}}>
                              <span style={{fontSize:12,fontWeight:600,color:"#1c1917"}}>{item.person}</span>
                              <span style={{fontSize:10,color:"#a8a29e"}}>{item.time}</span>
                            </div>
                            <div style={{fontSize:10,color:"#a8a29e",marginTop:1}}>{item.project}</div>
                            <div style={{fontSize:12,color:item.flag?"#92400e":"#78716c",marginTop:5}}>{item.note}</div>
                          </div>
                        </div>
                        {item.flag&&(
                          <button style={{marginTop:8,padding:"4px 10px",borderRadius:7,border:"none",background:"#f59e0b",color:"#1c1917",fontSize:10,fontWeight:600,cursor:"pointer"}}>Action needed</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
