import { useState } from "react";
import { Link } from "react-router-dom";
import { searchMedia } from "../api.js";
import LastVisited from "../components/LastVisited.jsx";
import ResultCard from "../components/ResultCard.jsx";
import { useAuth } from "../hooks/useAuth.jsx";
import { useCollection } from "../hooks/useCollection.js";

export default function SearchPage() {
    const { currentUser } = useAuth();
    const { addToCollection, isSaved } = useCollection();
    const [query, setQuery] = useState("");
    const [source, setSource] = useState("all");
    const [results, setResults] = useState([]);
    const [status, setStatus] = useState("");
    const [collectionStatus, setCollectionStatus] = useState("");
    const [collectionStatusType, setCollectionStatusType] = useState("success");
    const [showLoginModal, setShowLoginModal] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!query.trim()) {
            setStatus("Enter a title to search.");
            setResults([]);
            return;
        }

        setStatus("Searching...");

        try {
            const search = await searchMedia(query.trim(), source);

            setResults(search.results);

            if (search.skippedTmdb && source === "tmdb") {
                setStatus("Add a TMDB key in .env.local before searching TMDB.");
            } else if (search.skippedTmdb && source !== "tvmaze") {
                setStatus(`Showing ${search.results.length} TVMaze result(s). Add a TMDB key in .env.local to include TMDB.`);
            } else {
                setStatus(`Showing ${search.results.length} result(s).`);
            }
        } catch (error) {
            setStatus("Unable to load results right now. Please try again later.");
        }
    }

    async function handleAddToCollection(item) {
        if (!currentUser) {
            setShowLoginModal(true);
            return;
        }

        try {
            await addToCollection(item);
            setCollectionStatus(`${item.title} was added to your collection.`);
            setCollectionStatusType("success");
        } catch (error) {
            setCollectionStatus("Unable to add this title right now.");
            setCollectionStatusType("warning");
        }
    }

    return (
        <>
            <section className="alert alert-info shadow-sm" role="alert">
                <h2 className="h4 alert-heading">Lab 11 Firebase Auth and Firestore</h2>
                <p>
                    Search for movies and shows, then log in to save titles to your own Firestore collection.
                </p>
                <p className="mb-0">
                    Note: TVMaze works without a key. TMDB requires your key in <code>.env.local</code>. Please make sure you have loaded the API key into <code>.env.local</code> and restarted the development server.
                </p>
            </section>

            <section className="card shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="card-title">Search Movies and Shows</h2>
                    <form className="row g-3 align-items-end" onSubmit={handleSubmit}>
                        <div className="col-12 col-md-6">
                            <label className="form-label" htmlFor="media-search-input">Title</label>
                            <input id="media-search-input" className="form-control" type="search"
                                value={query} onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search movies and shows" />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label" htmlFor="source-filter">Source</label>
                            <select id="source-filter" className="form-select" value={source}
                                onChange={(event) => setSource(event.target.value)}>
                                <option value="all">All</option>
                                <option value="tmdb">TMDB only</option>
                                <option value="tvmaze">TVMaze only</option>
                            </select>
                        </div>

                        <div className="col-12 col-md-2">
                            <button className="btn btn-primary w-100 navbar-theme-color" type="submit">Search</button>
                        </div>
                    </form>

                    <p className="mt-3 mb-0" aria-live="polite">{status}</p>
                </div>
            </section>

            {collectionStatus && <div className={`alert alert-${collectionStatusType}`} aria-live="polite">{collectionStatus}</div>}

            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {/* This is a unique way to iterate over the results in React. 
                For each item in the results array, we create a ResultCard component */}
                {results.map((item) => (
                    <ResultCard
                        key={`${item.source}-${item.id}`}
                        item={item}
                        action={
                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                onClick={() => handleAddToCollection(item)}
                                disabled={currentUser && isSaved(item)}
                            >
                                {currentUser && isSaved(item) ? "In My Collection" : "Add to My Collection"}
                            </button>
                        }
                    />
                ))}
            </div>

            {showLoginModal && (
                <>
                    <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h2 className="modal-title h5">Login Required</h2>
                                    <button className="btn-close" type="button" aria-label="Close" onClick={() => setShowLoginModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <p className="mb-0">Please log in before adding titles to your collection.</p>
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-outline-secondary" type="button" onClick={() => setShowLoginModal(false)}>Close</button>
                                    <Link className="btn btn-primary navbar-theme-color" to="/login">Login</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop show"></div>
                </>
            )}

            <LastVisited pageName="search" />
        </>
    );
}
