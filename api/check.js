import { cloudflareRequest, zonePath } from "./_lib/cloudflare.js";
const valid = value => typeof value === "string" && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value);
const reserved = ["www","api","mail","ftp","admin","support","status","app","ns1","ns2"];
export default async function handler(req,res) {
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST") return res.status(405).json({error:"Method not allowed."});
  const label=String(req.body?.label||"").toLowerCase().trim();
  if(!valid(label)||reserved.includes(label)) return res.status(400).json({error:"That subdomain name is invalid or reserved."});
  try {
    const hostname=label+".netfy.co.zw";
    const result=await cloudflareRequest(zonePath()+"/dns_records?name="+encodeURIComponent(hostname));
    return res.status(200).json({available:result.result.length===0,hostname});
  } catch(error) { return res.status(503).json({error:error.message||"Availability check is unavailable."}); }
}
