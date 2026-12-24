import admin from "firebase-admin";
export function getAdmin() {
  if(admin.apps.length) return admin;
  const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if(!raw) throw new Error("Firebase Admin is not configured.");
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(raw))});
  return admin;
}
