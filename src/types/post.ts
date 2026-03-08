import type { Timestamp } from "firebase/firestore";

export interface Author {
    uid: string;
    displayName: string;
    photoURL: string | null;
}

export interface LikeInfo {
    uid: string;
    displayName: string;
    photoURL: string | null;
    likedAt: Timestamp;
}

export interface Post {
    id: string;
    content: string;
    createdAt: Timestamp;
    author: Author;
    likes: LikeInfo[];
}

export type NewPost = Omit<Post, "id">;