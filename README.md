# 🌐 NETFY SUBDOMAINS

### Your domain. Your identity.

A subdomain generation and management platform by **Moonix Tech** (also known as **Night Angel Tech**).

Netfy Subdomains is designed to help developers, creators and startups claim and manage a name under `netfy.co.zw`.

## Features

- Subdomain name validation and availability checks
- Cloudflare DNS integration through server-side API routes
- Firebase Admin ID-token verification for registration
- Responsive React interface
- Animated 3D network globe
- Motion effects and glass-style interface

## Stack

React · Vite · Three.js · React Three Fiber · Framer Motion · Firebase · Cloudflare · Vercel

## Local development

```bash
git clone https://github.com/boycoe7k/netfy-subdomains.git
cd netfy-subdomains
npm install
cp .env.example .env
npm run dev
```

## Environment

Set the Firebase web configuration (`VITE_FIREBASE_*`) for the client. Configure `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID`, and `FIREBASE_SERVICE_ACCOUNT_JSON` as server-only environment variables in Vercel.

Never expose Cloudflare or Firebase service-account credentials in frontend variables.

## Deployment

Deploy the repository to Vercel, then point `subdomains.netfy.co.zw` to the Vercel project. Configure the environment variables before enabling registration.

## Current implementation status

- [x] Responsive landing page
- [x] Interactive 3D globe
- [x] Animated domain preview
- [x] Server-side availability endpoint
- [x] Authenticated DNS registration endpoint scaffold
- [ ] Firebase sign-in UI and user dashboard
- [ ] DNS ownership and destination policy
- [ ] Production hardening and end-to-end testing

## Ownership

**Netfy** is a product of **Moonix Tech** (Night Angel Tech).

Website: https://netfy.co.zw  
App: https://subdomains.netfy.co.zw
