
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHErCRIKxG2epGvLXrHRnjw_vXFawK2wM",
  authDomain: "transcriptor-51488.firebaseapp.com",
  projectId: "transcriptor-51488",
  storageBucket: "transcriptor-51488.firebasestorage.app",
  messagingSenderId: "218962174540",
  appId: "1:218962174540:web:e85e114862022e1f370ae9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Helper to update usage statistics
export const updateStats = async (type: 'transcriptions' | 'enhancements') => {
  const statsRef = doc(db, "statistics", "global");
  try {
    const docSnap = await getDoc(statsRef);
    if (!docSnap.exists()) {
      await setDoc(statsRef, { transcriptions: 0, enhancements: 0 });
    }
    await updateDoc(statsRef, {
      [type]: increment(1)
    });
  } catch (error) {
    console.warn("Could not update stats (likely offline):", error);
  }
};

export const getStats = async () => {
  try {
    const statsRef = doc(db, "statistics", "global");
    const docSnap = await getDoc(statsRef);
    if (docSnap.exists()) {
      return docSnap.data() as { transcriptions: number, enhancements: number };
    }
  } catch (error) {
    console.warn("Failed to get document because the client is offline or error:", error);
  }
  // Return default values if offline or error
  return { transcriptions: 0, enhancements: 0 };
};
