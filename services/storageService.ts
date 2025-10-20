import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../components/src/config/firebase';

/**
 * Uploads a file (Blob or File) to Firebase Storage and returns a public download URL.
 * @param file File | Blob to upload
 * @param path Destination path in storage (e.g. `users/{userId}/images/photo.jpg`)
 */
export const uploadImage = async (file: Blob | File, path: string): Promise<string | null> => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const url = await getDownloadURL(snapshot.ref);
    return url;
  } catch (error) {
    console.error('Failed to upload image to storage:', error);
    return null;
  }
};
