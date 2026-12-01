// Firestore-backed service boundary. UI must use these methods rather than direct ad-hoc queries.
import { collection, doc, getDocs, setDoc, updateDoc, deleteDoc, query, where, serverTimestamp } from "firebase/firestore";
import { getFirebase } from "./firebase.js";
const path = name => collection(getFirebase().db, name);
export async function listRecords(collectionName, schoolId) {
  const q = query(path(collectionName), where("schoolId","==",schoolId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id:d.id, ...d.data() }));
}
export async function saveRecord(collectionName, id, data) {
  const ref = doc(path(collectionName), id);
  await setDoc(ref, { ...data, updatedAt:serverTimestamp() }, { merge:true });
}
export async function updateRecord(collectionName, id, data) {
  await updateDoc(doc(path(collectionName), id), { ...data, updatedAt:serverTimestamp() });
}
export async function removeRecord(collectionName, id) {
  await deleteDoc(doc(path(collectionName), id));
}
