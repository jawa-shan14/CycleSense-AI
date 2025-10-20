
import { collection, query, where, getDocs, addDoc, doc, getDoc, orderBy, limit } from 'firebase/firestore';
import { db, auth } from '../components/src/config/firebase';
import { DailyLogRecord } from '../types';

/**
 * HealthData maps to DailyLogRecord (Firestore document shape).
 */
export type HealthData = DailyLogRecord;

const COLLECTION = 'dailyLogs';

/**
 * Fetches historical daily logs for a user. If userId is omitted,
 * returns recent logs across users (limited).
 */
export const getHistoricalData = async (userId?: string, limitResults = 100): Promise<HealthData[]> => {
  try {
    const colRef = collection(db, COLLECTION);
    let q;
    if (userId) {
      q = query(colRef, where('userId', '==', userId), orderBy('date', 'desc'), limit(limitResults));
    } else {
      q = query(colRef, orderBy('date', 'desc'), limit(limitResults));
    }
    const snapshot = await getDocs(q);
    const results: HealthData[] = [];
    snapshot.forEach(docSnap => {
      const data = docSnap.data() as any;
      // Convert Firestore Timestamp to ISO string if present
      if (data.date && data.date.toDate) {
        data.date = data.date.toISOString();
      }
      results.push({ ...(data as HealthData), id: docSnap.id });
    });
    return results;
  } catch (error) {
    console.error('Failed to fetch historical data:', error);
    return [];
  }
};

export const saveDailyLog = async (log: Partial<DailyLogRecord>): Promise<string | null> => {
  try {
    const colRef = collection(db, COLLECTION);
    const docRef = await addDoc(colRef, log);
    return docRef.id;
  } catch (error) {
    console.error('Failed to save daily log:', error);
    return null;
  }
};

/**
 * Saves a daily log and automatically attaches the currently-signed-in user's uid (if available).
 */
export const saveDailyLogForCurrentUser = async (log: Partial<DailyLogRecord>): Promise<string | null> => {
  try {
    const uid = auth?.currentUser?.uid;
    const payload = { ...log, ...(uid ? { userId: uid } : {}) };
    return await saveDailyLog(payload as Partial<DailyLogRecord>);
  } catch (error) {
    console.error('Failed to save daily log for current user:', error);
    return null;
  }
};

export const getDailyLogById = async (id: string): Promise<HealthData | null> => {
  try {
    const docRef = doc(db, COLLECTION, id);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    const data = snap.data() as any;
    if (data.date && data.date.toDate) data.date = data.date.toISOString();
    return { ...(data as HealthData), id: snap.id };
  } catch (error) {
    console.error('Failed to get daily log by id:', error);
    return null;
  }
};
