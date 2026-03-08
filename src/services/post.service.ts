import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    onSnapshot,
    serverTimestamp,
    Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import type { Post, Author, LikeInfo } from "../types/post";

const COLLECTION = "posts";
const postsRef = collection(db, COLLECTION);

export const createPost = async (content: string, author: Author): Promise<void> => {
    await addDoc(postsRef, {
        content,
        createdAt: serverTimestamp(),
        author,
        likes: [],
    });
};

export const subscribePosts = (callback: (posts: Post[]) => void): (() => void) => {
    const q = query(postsRef, orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        const posts = snapshot.docs
            .filter((d) => {
                const change = snapshot.docChanges().find((c) => c.doc.id === d.id);
                return !(d.metadata.hasPendingWrites && change?.type === "added");
            })
            .map((d) => ({
                id: d.id,
                ...(d.data() as Omit<Post, "id">),
            }));
        callback(posts);
    });
};

export const updatePost = async (id: string, content: string): Promise<void> => {
    await updateDoc(doc(db, COLLECTION, id), { content });
};

export const deletePost = async (id: string): Promise<void> => {
    await deleteDoc(doc(db, COLLECTION, id));
};

export const toggleLike = async (
    postId: string,
    currentLikes: LikeInfo[],
    userInfo: Author,
): Promise<void> => {
    const ref = doc(db, COLLECTION, postId);
    const alreadyLiked = currentLikes.some((l) => l.uid === userInfo.uid);

    if (alreadyLiked) {
        await updateDoc(ref, {
            likes: currentLikes.filter((l) => l.uid !== userInfo.uid),
        });
    } else {
        const newLike: LikeInfo = {
            uid: userInfo.uid,
            displayName: userInfo.displayName,
            photoURL: userInfo.photoURL,
            likedAt: Timestamp.now(),
        };
        await updateDoc(ref, {
            likes: [...currentLikes, newLike],
        });
    }
};