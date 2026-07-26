import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
    fetchTmdbMovieDetails,
    fetchTmdbMovieReviews,
    fetchTvMazeShowDetails
} from "../api.js";
import LastVisited from "../components/LastVisited.jsx";

export default function DetailsPage() {
    const [searchParams] = useSearchParams();
    const source = searchParams.get("source");
    const id = searchParams.get("id");
    const [heading, setHeading] = useState("API Details Response");
    const [status, setStatus] = useState("Loading API response...");
    const [statusType, setStatusType] = useState("info");
    const [jsonData, setJsonData] = useState({});

    useEffect(() => {
        async function loadDetails() {
            if (!source || !id) {
                setStatus("Choose a result from the Search page to load API details.");
                setStatusType("warning");
                setJsonData({});
                return;
            }

            try {
                if (source === "tmdb") {
                    setStatus("Loading TMDB API response...");
                    const [details, reviews] = await Promise.all([
                        fetchTmdbMovieDetails(id),
                        fetchTmdbMovieReviews(id)
                    ]);

                    setHeading("TMDB API Response");
                    setJsonData({ details, reviews });
                    setStatus("TMDB details and reviews loaded successfully.");
                    setStatusType("success");
                    return;
                }

                if (source === "tvmaze") {
                    setStatus("Loading TVMaze show details...");
                    const details = await fetchTvMazeShowDetails(id);

                    setHeading("TVMaze API Response");
                    setJsonData({ details });
                    setStatus("TVMaze details loaded successfully.");
                    setStatusType("success");
                    return;
                }

                setStatus("Unknown API source.");
                setStatusType("warning");
                setJsonData({});
            } catch (error) {
                setStatus(source === "tmdb"
                    ? "Unable to load TMDB details. Check your API key and try again."
                    : "Unable to load TVMaze details. Please try again.");
                setStatusType("danger");
            }
        }

        loadDetails();
    }, [source, id]);

    return (
        <>
            <section className="card shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="card-title">Student Task</h2>
                    <p>
                        Use this JSON response to build a Bootstrap details page with React components. The finished
                        page should render from API data, not fixed static movie objects.
                    </p>
                    <p className="mb-0">
                        Required fields include title, image, description, rating, genres, release date, runtime,
                        status, extra API details, and reviews when available.
                    </p>
                </div>
            </section>

            <section className="card shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="card-title">Demo</h2>
                    <video className="w-100 rounded border" controls muted>
                        <source src="/images/demo.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </section>

            <section className="card shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="card-title">{heading}</h2>
                    <p className={`alert alert-${statusType} mb-3`} aria-live="polite">{status}</p>
                    <pre className="bg-dark text-white p-3 rounded json-output">
                        <code>{JSON.stringify(jsonData, null, 2)}</code>
                    </pre>
                </div>
            </section>

            <Link className="btn btn-primary navbar-theme-color" to="/">Back to Search</Link>
            <LastVisited pageName="details" />
        </>
    );
}
