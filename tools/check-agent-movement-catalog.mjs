// Agent Movement catalog consistency checks. Node.js >= 18; no dependencies.
// Scope: local structure and referential integrity only; no online checking.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
function parseCSV(input){
 const rows=[];let row=[],v="",state="start";
 const finish=()=>{row.push(v);rows.push(row);row=[];v="";state="start";};
 for(let i=0;i<input.length;i++){const c=input[i];
  if(state==="quoted"){if(c==='"'){if(input[i+1]==='"'){v+='"';i++;}else state="closed";}else v+=c;continue;}
  if(c==='\r'){if(input[i+1]!=='\n')throw Error("bare CR outside field");continue;}
  if(c==='\n'){finish();continue;}
  if(c===','){row.push(v);v="";state="start";continue;}
  if(state==="closed")throw Error("unexpected character after closing quote");
  if(c==='"'){if(state!=="start")throw Error("unexpected quote");state="quoted";continue;}
  v+=c;state="plain";
 }
 if(state==="quoted")throw Error("unterminated quoted field");
 if(row.length||v||state==="closed")finish();
 if(!rows.length)throw Error("empty CSV");
 const header=rows.shift();
 if(new Set(header).size!==header.length)throw Error("duplicate headers");
 if(rows.some(r=>r.length!==header.length))throw Error("row width mismatch");
 return {header,rows:rows.map(r=>Object.fromEntries(header.map((k,i)=>[k,r[i]])))};
}
function writeCSV(header,rows){const q=s=>{s=String(s??"");return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;};return [header.join(","),...rows.map(r=>header.map(k=>q(r[k])).join(","))].join("\n")+"\n";}
function check(input){
 const {csv,markdown,audit,readme,guide,backlog}=input;
 const a=parseCSV(csv),b=parseCSV(audit),errs=[];
 const must=(v,m)=>{if(!v)errs.push(m)};
 must(a.header.join(",")==="id,name,layer,latest_version,release_date,maturity,governing_body,primary_source_url,change_watch_url,movement_implication,notes,accessed","catalog header");
 must(b.header.join(",")==="record_id,checked_on,outcome,reference_checked,date_as_reported,publisher_status,evidence_url,additional_evidence_url,canonical_id,review_note","audit header");
 const ids=new Map(a.rows.map(x=>[x.id,x])),reviews=new Map(b.rows.map(x=>[x.record_id,x]));
 must(ids.size===a.rows.length,"duplicate catalog ID");must(reviews.size===b.rows.length,"duplicate audit ID");
 // Strict URL syntax, offline. Official-host authenticity is an editorial check.
 const http=s=>typeof s==="string"&&/^https:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?(?:[/?#][^\s\\<>]*)?$/i.test(s);
 const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const escape=s=>String(s??"").replaceAll("|","\\|").replaceAll("[","\\[").replaceAll("]","\\]").replace(/\s+/g," ");
 const lines=markdown.split(/\r?\n/).filter(x=>/^\| \[.*\]\(https:\/\//.test(x));
 must(lines.length===a.rows.length,"Markdown row count differs from CSV");
 const seen=new Map(),prefixes=new Map();
 for(const l of lines){const key=l.slice(0,l.indexOf(" | ",2)+3);seen.set(key,(seen.get(key)||0)+1);}
 for(const r of a.rows){
  const key=`| [${escape(r.name)}](${r.primary_source_url}) | `;prefixes.set(key,(prefixes.get(key)||0)+1);
  must(/^[a-z0-9][a-z0-9-]*$/.test(r.id),r.id+" invalid id");
  // Some historical notes are legitimately empty. Mandatory discovery metadata is checked separately.
  must(Boolean(r.name&&r.layer&&r.movement_implication&&r.governing_body&&r.maturity),r.id+" missing content");
  must(!r.accessed||date(r.accessed),r.id+" malformed catalog access date");
  must(http(r.primary_source_url)&&http(r.change_watch_url),r.id+" invalid source syntax");
  if(r.id.startsWith("expanded-")){
   const priorities=[...r.notes.matchAll(/(?:^|; )tier=(Core|Conditional|Watch)(?=;|$)/g)];
   const tracks=[...r.notes.matchAll(/(?:^|; )tracks=(C[1-7](?: C[1-7])*)(?=;|$)/g)];
   must(priorities.length===1,r.id+" invalid research priority");
   must(tracks.length===1&&new Set(tracks[0][1].split(" ")).size===tracks[0][1].split(" ").length,r.id+" invalid research tracks");
   const v=reviews.get(r.id);
   if(!v){
    must(!r.accessed&&r.latest_version==="not individually version-verified"&&r.release_date==="not individually rechecked",r.id+" unreviewed row promoted");
    must(!/(?:^|; )review=/.test(r.notes),r.id+" unreviewed status marker");
   } else {
    must(r.accessed===v.checked_on&&r.latest_version===v.reference_checked&&r.primary_source_url===v.evidence_url&&r.change_watch_url===(v.additional_evidence_url||v.evidence_url)&&r.maturity===v.publisher_status,r.id+" audit/catalog drift");
    const markers=[...r.notes.matchAll(/(?:^|; )review=([a-z_]+)(?=;|$)/g)];
    must(markers.length===1&&markers[0][1]===v.outcome,r.id+" review note/outcome mismatch");
    if(v.outcome==="alias")must(r.notes.split("; ").includes("canonical_id="+v.canonical_id),r.id+" alias note mismatch");
   }
  }
 }
 for(const [key,n] of prefixes)must(seen.get(key)===n,"missing or repeated Markdown reference "+key.slice(0,180));
 const valid=new Set(["reviewed_metadata","draft_metadata","replaced_draft","alias"]);
 for(const r of b.rows){
  must(ids.has(r.record_id),r.record_id+" missing catalog record");
  must(date(r.checked_on)&&valid.has(r.outcome)&&http(r.evidence_url)&&(!r.additional_evidence_url||http(r.additional_evidence_url))&&!!r.reference_checked&&!!r.publisher_status&&!!r.review_note,r.record_id+" malformed audit");
  if(r.outcome==="alias")must(r.canonical_id!==r.record_id&&ids.has(r.canonical_id)&&reviews.has(r.canonical_id)&&reviews.get(r.canonical_id)?.outcome!=="alias",r.record_id+" invalid alias target");
  else must(r.canonical_id===r.record_id,r.record_id+" invalid canonical target");
 }
 const groups=new Map();for(const r of a.rows.filter(x=>x.id.startsWith("expanded-")))groups.set(r.layer,(groups.get(r.layer)||0)+1);
 for(const [g,n] of groups)must(markdown.includes("### "+g+" ("+n+")"),"category heading count mismatch "+g);
 for(const l of ["projects/yazses.md","projects/novafabric.md","projects/kubeintellect.md","projects/agent-movement.md","projects/agent-movement-start-here.md","data/agent-movement-source-audit.csv","projects/agent-movement-verification.md"])must(readme.includes("]("+l+")"),"README missing "+l);
 must(guide.includes("../data/agent-movement-source-audit.csv")&&guide.includes("agent-movement-verification.md"),"guide missing audit/backlog links");
 must(backlog.includes("../data/agent-movement-source-audit.csv")&&backlog.includes("agent-movement-start-here.md"),"backlog missing audit/guide links");
 for(const [name,content] of Object.entries(input))must(!/github\.com\/MSKazemi\/agent-movement(?:[\/#?]|$)|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}/i.test(content),"potential private link or credential marker in "+name);
 if(errs.length)throw Error(errs.slice(0,15).join("\n"));
 const core=a.rows.filter(r=>r.id.startsWith("expanded-")&&/tier=Core(;|$)/.test(r.notes));
 const coreReviewed=core.filter(r=>reviews.has(r.id)).length;
 const historical=a.rows.filter(r=>!r.id.startsWith("expanded-"));
 const historicalReviewed=historical.filter(r=>reviews.has(r.id)).length;
 const pending=pendingQueue(input);
 const pendingCounts=pending.reduce((m,r)=>(m[r.priority]=(m[r.priority]||0)+1,m),{});
 must(pending.length+b.rows.length===a.rows.length,"pending/audit partition mismatch");
 must(core.length-coreReviewed===(pendingCounts.Core||0),"core queue mismatch");
 // A correctly linked row must also show the matching review state, not just its name and source.
 const expectedReview={reviewed_metadata:"Reviewed metadata",draft_metadata:"Draft metadata",replaced_draft:"Replaced draft"};
 for(const r of a.rows.filter(x=>x.id.startsWith("expanded-"))){
  const prefix="| ["+escape(r.name)+"]("+r.primary_source_url+") | ";
  const v=reviews.get(r.id);
  const state=v?(v.outcome==="alias"?"Alias — "+v.canonical_id:expectedReview[v.outcome]):"Pending";
  const line=lines.find(x=>x.startsWith(prefix));
  const expected=prefix+(r.notes.match(/tier=(Core|Conditional|Watch)(;|$)/)?.[1]||"")+" | "+escape(r.movement_implication)+" | "+escape(r.notes.match(/tracks=([^;]+)/)?.[1]||"")+" | "+state+" |";
  must(line&&line.endsWith(" | "+state+" |"),r.id+" Markdown review label mismatch");
  must(line===expected,r.id+" Markdown research fields mismatch");
 }
 for(const r of historical){
  const prefix="| ["+escape(r.name)+"]("+r.primary_source_url+") | ";
  const line=lines.find(x=>x.startsWith(prefix)),v=reviews.get(r.id);
  const suffix=v?" ["+escape(v.reference_checked)+"]("+v.evidence_url+") — "+escape(v.publisher_status)+" |":" Pending |";
  must(line&&line.endsWith(suffix),r.id+" historical observation mismatch");
 }
 if(errs.length)throw Error(errs.slice(0,15).join("\n"));
 return {records:a.rows.length,unique_ids:ids.size,audit_records:b.rows.length,aliases:b.rows.filter(r=>r.outcome==="alias").length,markdown_rows:lines.length,discovery_groups:groups.size,core_discovery_records:core.length,core_metadata_observations:coreReviewed,historical_records:historical.length,historical_metadata_observations:historicalReviewed,pending_records:pending.length,pending_by_priority:pendingCounts};
}
function pendingQueue(input){
 const {rows}=parseCSV(input.csv),reviews=new Set(parseCSV(input.audit).rows.map(r=>r.record_id));
 const rank={Core:0,Historical:1,Conditional:2,Watch:3};
 return rows.filter(r=>!reviews.has(r.id)).map(r=>({
  id:r.id,priority:r.id.startsWith("expanded-")?(r.notes.match(/tier=(Core|Conditional|Watch)(;|$)/)?.[1]||"Watch"):"Historical",
  name:r.name,source:r.primary_source_url
 })).sort((a,b)=>rank[a.priority]-rank[b.priority]||a.id.localeCompare(b.id,"en"));
}
// Mutations must actually change an input and trigger the intended diagnostic.
function selfTest(input){
 const base=parseCSV(input.csv),a=parseCSV(input.audit);
 const mutants=[];
 const csvWith=(id,change)=>writeCSV(base.header,base.rows.map(r=>r.id===id?{...r,...change}:r));
 const auditWith=(id,change)=>writeCSV(a.header,a.rows.map(r=>r.record_id===id?{...r,...change}:r));
 const add=(name,expected,patch)=>mutants.push({name,expected,input:{...input,...patch}});
 const reviewed=base.rows.find(r=>r.id.startsWith("expanded-")&&r.accessed);
 const historical=base.rows.find(r=>!r.id.startsWith("expanded-")&&a.rows.some(v=>v.record_id===r.id));
 const alias=a.rows.find(r=>r.outcome==="alias");
 if(!reviewed||!historical||!alias||!base.rows.length||!a.rows.length)throw Error("Catalog self-test fixtures unavailable");
 add("duplicate ID","duplicate catalog ID",{csv:writeCSV(base.header,[...base.rows,base.rows[0]])});
 add("malformed quoting","unterminated quoted field",{csv:input.csv+'"'});
 add("wrong row width","row width mismatch",{csv:input.csv+"short,row\n"});
 add("missing Markdown row","Markdown row count differs from CSV",{markdown:input.markdown.replace(/^\| \[.*\]\(https:\/\/.*\n/m,"")});
 add("unknown audit record","missing catalog record",{audit:auditWith(a.rows[0].record_id,{record_id:"missing-record",canonical_id:"missing-record"})});
 add("self-alias","invalid alias target",{audit:auditWith(alias.record_id,{canonical_id:alias.record_id})});
 // Use a reviewed row and remove its evidence to create a false-promotion case
 // even when the real catalog has zero pending records.
 add("false promotion","unreviewed row promoted",{audit:writeCSV(a.header,a.rows.filter(r=>r.record_id!==reviewed.id))});
 add("incorrect Markdown review label","Markdown review label mismatch",{markdown:input.markdown.replace(/ \| Reviewed metadata \|\n/," | Pending |\n")});
 add("missing historical observation","historical observation mismatch",{markdown:input.markdown.replace(/^(\| \[.*?\]\(https:\/\/[^\n]*?) \| \[[^\n]*?\]\(https:\/\/[^\n]*?\) — [^\n]+ \|$/m,"$1 | Pending |")});
 add("invalid source host","invalid source syntax",{csv:csvWith(reviewed.id,{change_watch_url:"https://publisher.example@wrong.example/"})});
 add("watch URL drift","audit/catalog drift",{csv:csvWith(reviewed.id,{change_watch_url:"https://example.org/changed"})});
 add("review marker mismatch","review note/outcome mismatch",{csv:csvWith(reviewed.id,{notes:reviewed.notes.replace(/; review=[a-z_]+;/,"; review=alias;")})});
 add("missing cross-project navigation","README missing projects/novafabric.md",{readme:input.readme.replaceAll("](projects/novafabric.md)","](projects/novafabric-missing.md)")});
 add("invalid research tracks","invalid research tracks",{csv:csvWith(reviewed.id,{notes:reviewed.notes.replace(/tracks=[^;]+;/,"tracks=C8;")})});
 add("invalid catalog date","malformed catalog access date",{csv:csvWith(historical.id,{accessed:"2026-02-30"})});
 add("altered research rationale","Markdown research fields mismatch",{csv:csvWith(reviewed.id,{movement_implication:reviewed.movement_implication+" (mutated)"})});
 const rejected=[];
 for(const test of mutants){
  if(Object.keys(input).every(k=>input[k]===test.input[k]))throw Error("no-op mutation: "+test.name);
  let message="";
  try{check(test.input)}catch(e){message=String(e.message)}
  if(!message.includes(test.expected))throw Error("wrong/no rejection for "+test.name+": "+message);
  rejected.push(test.name);
 }
 return rejected;
}
const root = new URL("../", import.meta.url);
const file = (path) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");
try {
 const input = {
  csv:file("data/agent-movement-standards.csv"),
  markdown:file("projects/agent-movement.md"),
  audit:file("data/agent-movement-source-audit.csv"),
  readme:file("README.md"),
  guide:file("projects/agent-movement-start-here.md"),
  backlog:file("projects/agent-movement-verification.md"),
 };
 const report=check(input);
 if(process.argv.includes("--pending")) console.log(JSON.stringify(pendingQueue(input),null,2));
 else console.log(JSON.stringify(report, null, 2));
 if(process.argv.includes("--self-test")) console.log("Rejected mutations: " + selfTest(input).join(", "));
} catch(error) {
 console.error(error.message);
 process.exitCode = 1;
}
