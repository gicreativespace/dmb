import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig } from "../config/firebase-config.js";

export function firebaseReady() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}
export function getFirebase() {
  if (!firebaseReady()) throw new Error("Firebase configuration is missing. Configure .env first.");
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  return { app, auth: getAuth(app), db: getFirestore(app) };
}
