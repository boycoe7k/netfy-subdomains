import { cloudflareRequest, zonePath } from "./_lib/cloudflare.js";
import { getAdmin } from "./_lib/firebase-admin.js";
const valid = value => typeof value === "string" && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value);
const reserved = ["www","api","mail","ftp","admin","support","status","app","ns1","ns2"];
const ipv4 = value => typeof value === "string" && value.split(".").length===4 && value.split(".").every(part=>/^(0|[1-9]\d{0,2})$/.test(part)&&Number(part)<=255);
export default async function handler(req,res) {
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST") return res.status(405).json({error:"Method not allowed."});
  const label=String(req.body?.label||"").toLowerCase().trim();
  const destination=String(req.body?.destination||process.env.SUBDOMAIN_TARGET_IP||"").trim();
  if(!valid(label)||reserved.includes(label)) return res.status(400).json({error:"Invalid or reserved subdomain."});
  if(!ipv4(destination)) return res.status(400).json({error:"A valid IPv4 destination is required."});
  const bearer=req.headers.authorization||"";
  if(!bearer.startsWith("Bearer ")) return res.status(401).json({error:"Sign in before registering a subdomain."});
  try {
    const admin=getAdmin();
    const decoded=await admin.auth().verifyIdToken(bearer.slice(7));
    const db=admin.firestore(), hostname=label+".netfy.co.zw", ref=db.collection("subdomains").doc(label);
    await db.runTransaction(async tx=>{
      const existing=await tx.get(ref);
      if(existing.exists) throw new Error("This subdomain has already been claimed.");
      tx.create(ref,{label,hostname,uid:decoded.uid,destination,status:"provisioning",createdAt:admin.firestore.FieldValue.serverTimestamp()});
    });
    try {
      const created=await cloudflareRequest(zonePath()+"/dns_records",{method:"POST",body:JSON.stringify({type:"A",name:hostname,content:destination,ttl:1,proxied:false})});
      await ref.update({status:"active",dnsRecordId:created.result.id});
      return res.status(201).json({success:true,hostname,status:"active"});
    } catch(dnsError) { await ref.delete(); throw dnsError; }
  } catch(error) {
    const message=error.message||"Could not register this subdomain.";
    const status=/token|auth|credential/i.test(message)?401:/already been claimed/i.test(message)?409:503;
    return res.status(status).json({error:message});
  }
}
