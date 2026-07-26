import { useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Area,
    AreaChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Scatter,
    ScatterChart,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";
import {
    buildTrendingGenreData,
    fetchTmdbMovieCountsSince2016,
    fetchTmdbMovieGenres,
    fetchTmdbTrendingMovies
} from "../api.js";
import LastVisited from "../components/LastVisited.jsx";

const chartColors = ["#00274c", "#ff6600", "#198754", "#6f42c1", "#dc3545", "#0dcaf0", "#ffc107", "#6c757d"];

// TODO: These are static sample datasets for the student visualizations. You need to replace them with real TMDB data in your implementation.
const sampleIndustryData = [
    { year: 2018, averageBudget: 65, averageRevenue: 190, averageVoteScore: 6.4, actionAdventureDensity: 34, dramaThrillerDensity: 42 },
    { year: 2020, averageBudget: 72, averageRevenue: 215, averageVoteScore: 6.6, actionAdventureDensity: 39, dramaThrillerDensity: 38 },
    { year: 2022, averageBudget: 58, averageRevenue: 120, averageVoteScore: 6.2, actionAdventureDensity: 28, dramaThrillerDensity: 44 },
    { year: 2024, averageBudget: 81, averageRevenue: 260, averageVoteScore: 6.7, actionAdventureDensity: 43, dramaThrillerDensity: 35 },
    { year: 2026, averageBudget: 95, averageRevenue: 310, averageVoteScore: 6.9, actionAdventureDensity: 47, dramaThrillerDensity: 32 }
];
const sampleSeasonalData = [
    { year: 2022, spring: 42, summer: 68, fall: 55, winter: 36 },
    { year: 2023, spring: 48, summer: 74, fall: 61, winter: 40 },
    { year: 2024, spring: 45, summer: 81, fall: 58, winter: 44 },
    { year: 2025, spring: 52, summer: 88, fall: 63, winter: 47 },
    { year: 2026, spring: 49, summer: 76, fall: 66, winter: 43 }
];
const sampleRoiData = [
    { budget: 25, revenue: 85 },
    { budget: 60, revenue: 240 },
    { budget: 110, revenue: 410 },
    { budget: 180, revenue: 520 },
    { budget: 230, revenue: 780 }
];

export default function AboutPage() {
    const [genreData, setGenreData] = useState([]);
    const [yearData, setYearData] = useState([]);
    const [status, setStatus] = useState("Loading movie database dashboard...");
    const [statusType, setStatusType] = useState("info");
    //useEffect is called when the component is first rendered. It will fetch data from the TMDB API and update the state with the results. 
    // The empty dependency array [] means this effect only runs once when the component mounts.
    useEffect(() => {
        async function loadDashboardData() {
            try {
                const [trendingMovies, genres, movieCountsByYear] = await Promise.all([
                    fetchTmdbTrendingMovies(),
                    fetchTmdbMovieGenres(),
                    fetchTmdbMovieCountsSince2016()
                ]); //async functions that fetch data from the TMDB API. Promise.all is used to run these requests in parallel, improving performance.
                const genreData = buildTrendingGenreData(trendingMovies, genres);
                console.log("Trending Movies:", trendingMovies);
                console.log("Genres:", genres);
                console.log("Movie Counts by Year:", movieCountsByYear);
                console.log("Genre Data:", genreData);
                setGenreData(genreData);
                setYearData(movieCountsByYear);
                setStatus("Dashboard loaded from TMDB API data.");
                setStatusType("success");
            } catch (error) {
                setStatus("Unable to load dashboard data. Check your TMDB API key in .env.local.");
                setStatusType("danger");
            }
        }

        loadDashboardData();
    }, []);

    return (
        <>
            <section className="card shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="card-title">About Our Movie Database</h2>
                    <p className="card-text">
                        Movies Portal combines data from two external APIs. TMDB provides movie search, details,
                        reviews, genres, trending movies, and discovery data. TVMaze provides show search and show
                        details without requiring an API key.
                    </p>
                    <p className="card-text mb-0">
                        Lab 10 uses Recharts to turn API responses into dashboard visualizations. This demonstrates why
                        React's community ecosystem is useful: we can install a focused charting library instead of
                        building every visualization from scratch.
                    </p>
                </div>
            </section>

            <div className={`alert alert-${statusType}`} role="alert">{status}</div>

            <section className="row g-4 mb-4">
                <div className="col-12 col-xl-5">
                    <article className="card shadow-sm h-100">
                        <div className="card-body">
                            <h2 className="h4 card-title">Trending Movie Genres</h2>
                            <p className="text-body-secondary">
                                Genre counts are calculated from TMDB's weekly trending movies response.
                            </p>
                            <div className="chart-panel">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={genreData}
                                            dataKey="count"
                                            nameKey="genre"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={110}
                                            label
                                        >
                                            {genreData.map((entry, index) => (
                                                <Cell key={entry.genre} fill={chartColors[index % chartColors.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </article>
                </div>

                <div className="col-12 col-xl-7">
                    <article className="card shadow-sm h-100">
                        <div className="card-body">
                            <h2 className="h4 card-title">Movies Per Year Since 2016</h2>
                            <p className="text-body-secondary">
                                Counts come from TMDB Discover API using one request per release year.
                            </p>
                            <div className="chart-panel">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={yearData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="year" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="movies" fill="#00274c" name="Movies" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
            {/* TODO: Implement Student Visualization 1 */}
            <section className="card shadow-sm mb-4 placeholder-card">
                <div className="placeholder-watermark">INCOMPLETE</div>
                <div className="card-body">
                    <h2 className="h4 card-title">Student Visualization 1: Industry Timeline Area Chart</h2>
                    <p className="text-body-secondary">
                        Replace this placeholder with real TMDB data. Suggestion: Track average budget, average revenue, average
                        vote score, Action/Adventure density, and Drama/Thriller density over time.
                    </p>
                    <div className="chart-panel">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sampleIndustryData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="year" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="averageBudget" stackId="1" stroke="#00274c" fill="#00274c" name="Average Budget" />
                                <Area type="monotone" dataKey="averageRevenue" stackId="1" stroke="#ff6600" fill="#ff6600" name="Average Revenue" />
                                <Area type="monotone" dataKey="actionAdventureDensity" stackId="1" stroke="#198754" fill="#198754" name="Action/Adventure Density" />
                                <Area type="monotone" dataKey="dramaThrillerDensity" stackId="1" stroke="#6f42c1" fill="#6f42c1" name="Drama/Thriller Density" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>
            {/* TODO: Implement Student Visualization 2 */}

            <section className="row g-4 mb-4">
                <div className="col-12 col-xl-6">
                    <article className="card shadow-sm h-100 placeholder-card">
                        <div className="placeholder-watermark">INCOMPLETE</div>
                        <div className="card-body">
                            <h2 className="h4 card-title">Student Visualization 2: Seasonal Release Stacked Chart</h2>
                            <p className="text-body-secondary">
                                Suggestion: Aggregate movies from the past five years by release season: Spring,
                                Summer, Fall, and Winter.
                            </p>
                            <div className="chart-panel">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={sampleSeasonalData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="year" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="spring" stackId="seasons" fill="#198754" name="Spring" />
                                        <Bar dataKey="summer" stackId="seasons" fill="#ff6600" name="Summer" />
                                        <Bar dataKey="fall" stackId="seasons" fill="#6f42c1" name="Fall" />
                                        <Bar dataKey="winter" stackId="seasons" fill="#0dcaf0" name="Winter" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </article>
                </div>
                {/* TODO: Implement Student Visualization 3 */}

                <div className="col-12 col-xl-6">
                    <article className="card shadow-sm h-100 placeholder-card">
                        <div className="placeholder-watermark">INCOMPLETE</div>
                        <div className="card-body">
                            <h2 className="h4 card-title">Student Visualization 3: Budget vs Revenue Scatter Plot</h2>
                            <p className="text-body-secondary">
                                Suggestion: Plot budget against revenue across many films to visualize financial return on
                                investment and identify outliers.
                            </p>
                            <div className="chart-panel">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ScatterChart>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="budget" name="Budget" unit="M" />
                                        <YAxis dataKey="revenue" name="Revenue" unit="M" />
                                        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                                        <Scatter name="Movies" data={sampleRoiData} fill="#00274c" />
                                    </ScatterChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            <LastVisited pageName="about" />
        </>
    );
}
