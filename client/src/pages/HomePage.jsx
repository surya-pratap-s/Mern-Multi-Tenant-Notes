import React, { useEffect, useState, useCallback } from "react";
import {
    MoreHorizontal,
    Search,
    ArrowUpDown,
    Filter,
    ChevronDown,
    Check,
    Edit,
    Trash2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const sortbyData = [
    { name: "Updated Date", value: "updatedAt" },
    { name: "Created Date", value: "createdAt" },
    { name: "Title", value: "title" },
    { name: "Member", value: "member" },
];

export default function HomePage() {
    const navigate = useNavigate();
    const { user, getNotes, deleteNote } = useAuth();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("updatedAt");
    const [order, setOrder] = useState("desc");

    const [isFilter, setIsFilter] = useState(false);
    const [sortByOpen, setSortByOpen] = useState(false);
    const [activeNoteId, setActiveNoteId] = useState(null);

    /* ---------------- FETCH NOTES ---------------- */
    const fetchNotes = useCallback(async () => {
        setLoading(true);
        try {
            const res = await getNotes({ search, sortBy, order });
            if (res?.success) {
                setNotes(res.data);
            } else {
                toast.error(res?.message || "Failed to fetch notes");
            }
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Server error while fetching notes"
            );
        } finally {
            setLoading(false);
        }
    }, [getNotes, search, sortBy, order]);

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    /* ---------------- DELETE NOTE ---------------- */
    const handleDelete = (noteId) => {
        toast.info(
            <div className="flex flex-col">
                <span>Are you sure you want to delete this note?</span>

                <div className="flex justify-end gap-2 mt-3">
                    <button
                        onClick={async () => {
                            try {
                                const res = await deleteNote(noteId);
                                toast.dismiss();

                                if (res?.success) {
                                    setNotes((prev) => prev.filter((n) => n._id !== noteId));
                                    toast.success("Note deleted successfully");
                                } else {
                                    toast.error(res?.message || "Failed to delete note");
                                }
                            } catch (err) {
                                toast.dismiss();
                                toast.error(
                                    err.response?.data?.message || "Delete failed"
                                );
                            }
                        }}
                        className="px-3 py-1.5 bg-red-500 text-white rounded text-sm"
                    >
                        Yes, Delete
                    </button>

                    <button
                        onClick={() => toast.dismiss()}
                        className="px-3 py-1.5 bg-gray-600 text-white rounded text-sm"
                    >
                        Cancel
                    </button>
                </div>
            </div>,
            { autoClose: false, closeOnClick: false }
        );
    };

    return (
        <Layout>
            <div
                className="overflow-y-auto flex-1"
                style={{ height: "100vh", paddingBottom: 80 }}
            >
                {/* SEARCH & FILTER BAR */}
                <div className="p-4 border-b border-white/10">
                    <div className="flex items-center justify-between gap-3">
                        {/* SEARCH */}
                        <div className="relative w-full md:w-1/3">
                            <Search
                                className="absolute left-3 top-3 text-gray-400"
                                size={18}
                            />
                            <input
                                type="text"
                                placeholder="Search notes by title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="
                  pl-10 pr-4 py-2.5 w-full rounded-xl
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  text-sm text-white
                  placeholder:text-gray-400
                  focus:outline-none
                  focus:ring-2 focus:ring-indigo-500/40
                  transition
                "
                            />
                        </div>

                        {/* ACTIONS */}
                        <div className="flex gap-2">
                            <button
                                onClick={() =>
                                    setOrder(order === "asc" ? "desc" : "asc")
                                }
                                className="
                  p-2 rounded-lg
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  hover:bg-white/10
                  transition
                "
                            >
                                <ArrowUpDown className="h-5 w-5" />
                            </button>

                            {user?.role === "admin" && (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsFilter((v) => !v)}
                                        className="
                      p-2 rounded-lg
                      bg-white/5 backdrop-blur-xl
                      border border-white/10
                      hover:bg-white/10
                      transition
                    "
                                    >
                                        <Filter className="h-5 w-5" />
                                    </button>

                                    {isFilter && (
                                        <div className="
                      absolute z-20 top-10 right-0
                      w-52 p-3 rounded-xl
                      bg-gray-900/90 backdrop-blur-xl
                      border border-white/10
                      shadow-xl
                    ">
                                            <label className="block text-xs text-gray-300 mb-2">
                                                Sort By
                                            </label>

                                            <button
                                                onClick={() =>
                                                    setSortByOpen((v) => !v)
                                                }
                                                className="
                          flex w-full items-center justify-between
                          rounded-lg bg-white/5
                          py-2 px-3 text-sm text-white
                          border border-white/10
                        "
                                            >
                                                <span>
                                                    {
                                                        sortbyData.find(
                                                            (s) => s.value === sortBy
                                                        )?.name
                                                    }
                                                </span>
                                                <ChevronDown
                                                    size={16}
                                                    className={`transition ${sortByOpen ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>

                                            {sortByOpen && (
                                                <div className="mt-2 rounded-lg overflow-hidden border border-white/10">
                                                    {sortbyData.map((i) => (
                                                        <div
                                                            key={i.value}
                                                            onClick={() => {
                                                                setSortBy(i.value);
                                                                setSortByOpen(false);
                                                            }}
                                                            className={`
                                px-3 py-2 text-sm cursor-pointer
                                flex justify-between items-center
                                hover:bg-indigo-500/20
                                ${sortBy === i.value
                                                                    ? "bg-indigo-600/30"
                                                                    : ""
                                                                }
                              `}
                                                        >
                                                            <span>{i.name}</span>
                                                            {sortBy === i.value && (
                                                                <Check size={14} />
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* NOTES GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 p-4 gap-4">
                    {loading ? (
                        <div className="col-span-full text-center py-20 text-gray-400">
                            Loading notes…
                        </div>
                    ) : notes.length === 0 ? (
                        <div className="col-span-full text-center py-20 text-gray-400">
                            No notes found
                        </div>
                    ) : (
                        notes.map((note) => (
                            <div
                                key={note._id}
                                className="
                  relative p-4 rounded-2xl
                  bg-gradient-to-br from-white/10 to-white/5
                  backdrop-blur-xl
                  border border-white/10
                  hover:border-indigo-500/40
                  hover:shadow-lg hover:shadow-indigo-500/10
                  transition-all duration-300
                  group
                "
                            >
                                {/* HEADER */}
                                <div className="flex justify-between items-start">
                                    <h4 className="
                    text-sm font-semibold text-white
                    group-hover:text-indigo-300 transition
                  ">
                                        {note.title}
                                    </h4>

                                    <MoreHorizontal
                                        className="h-4 w-4 text-gray-400 cursor-pointer hover:text-white transition"
                                        onClick={() =>
                                            setActiveNoteId(
                                                activeNoteId === note._id
                                                    ? null
                                                    : note._id
                                            )
                                        }
                                    />
                                </div>

                                {/* MENU */}
                                {activeNoteId === note._id && (
                                    <div className="
                    absolute top-8 right-3 z-20
                    min-w-[120px]
                    rounded-xl
                    bg-gray-900/90 backdrop-blur-xl
                    border border-white/10
                    shadow-xl
                    p-2 flex flex-col gap-1
                  ">
                                        {note.authorId?._id === user?.id && (
                                            <button
                                                onClick={() =>
                                                    navigate(`/note-create/${note._id}`)
                                                }
                                                className="
                          flex items-center gap-2
                          px-2 py-1.5 rounded
                          text-sm text-blue-400
                          hover:bg-white/5
                        "
                                            >
                                                <Edit className="w-4 h-4" />
                                                Edit
                                            </button>
                                        )}

                                        <button
                                            onClick={() => handleDelete(note._id)}
                                            className="
                        flex items-center gap-2
                        px-2 py-1.5 rounded
                        text-sm text-red-400
                        hover:bg-white/5
                      "
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Delete
                                        </button>
                                    </div>
                                )}

                                {/* CONTENT */}
                                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                                    {note.sub ||
                                        note.content?.slice(0, 100) ||
                                        "No description"}
                                </p>

                                {/* FOOTER */}
                                <span className="text-[11px] text-gray-500 mt-4 block">
                                    {note.authorId?.email || "Unknown"}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </Layout>
    );
}
