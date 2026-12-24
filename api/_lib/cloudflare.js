export async function cloudflareRequest(path, options = {}) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token || !process.env.CLOUDFLARE_ZONE_ID) throw new Error("DNS service is not configured yet.");
  const response = await fetch("https://api.cloudflare.com/client/v4"+path,{
    ...options,headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",...(options.headers||{})}
  });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(data.errors?.[0]?.message || "Cloudflare request failed.");
  return data;
}
export const zonePath = () => "/zones/"+process.env.CLOUDFLARE_ZONE_ID;
