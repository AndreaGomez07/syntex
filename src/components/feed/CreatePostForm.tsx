import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { createPost } from "../../services/post.service";
import { Send, Loader2 } from "lucide-react";

export default function CreatePostForm() {
    const { user } = useAuth();
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    if (!user) return null;

    const handleSubmit = async () => {
        const trimmed = content.trim();
        if (!trimmed) return;

        setLoading(true);
        try {
            await createPost(trimmed, {
                uid: user.uid,
                displayName: user.displayName || "Anónimo",
                photoURL: user.photoURL,
            });
            setContent("");
        } catch (e) {
            console.error("Error al crear post:", e);
        } finally {
            setLoading(false);
        }
    };

    const displayName = user.displayName || user.email || "Usuario";
    const initials = displayName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 mb-6">
            <div className="flex gap-3">
                {/* Avatar */}
                {user.photoURL ? (
                    <img src={user.photoURL} alt={displayName} className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10 shrink-0" />
                ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold text-white ring-2 ring-white/10 shrink-0">
                        {initials || "?"}
                    </div>
                )}

                {/* Input */}
                <div className="flex-1">
                    <div className="relative">
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="¿Qué estás pensando?"
                            rows={3}
                            disabled={loading}
                            className="w-full bg-transparent text-white placeholder-slate-500 text-sm resize-none
                                       focus:outline-none border-none disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                        />
                    </div>

                    {/* Bottom bar */}
                    <div className="flex justify-end pt-3 border-t border-white/5">
                        <button
                            onClick={handleSubmit}
                            disabled={loading || !content.trim()}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40
                                       text-white text-sm font-medium px-4 py-2 rounded-xl transition-all
                                       active:scale-[0.98] shadow-md hover:shadow-lg hover:shadow-blue-500/20
                                       cursor-pointer disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    Publicar
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}




