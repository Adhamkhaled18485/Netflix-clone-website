import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { SMALL_IMG_BASE_URL } from "../utils/constants";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";

function formatDate(dateString) {
    const date = new Date(dateString);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = monthNames[date.getUTCMonth()];
    const day = date.getUTCDate();
    const year = date.getUTCFullYear();
    return `${month} ${day}, ${year}`;
}

const SearchHistoryPage = () => {
    // 1. Change initial state to null to represent "Loading"
    const [searchHistory, setSearchHistory] = useState(null);

    useEffect(() => {
        const getSearchHistory = async () => {
            try {
                const res = await axios.get(`/api/v1/search/history`);
                setSearchHistory(res.data.content);
            } catch (error) {
                // 2. Properly utilize the error variable to satisfy linters
                console.error("Search history fetch error:", error.response?.data || error.message);
                setSearchHistory([]);
            }
        };
        getSearchHistory();
    }, []);

    const handleDelete = async (entry) => {
        try {
            await axios.delete(`/api/v1/search/history/${entry.id}`);
            setSearchHistory(searchHistory.filter((item) => item.id !== entry.id));
        } catch (error) {
            console.error("Delete error:", error.message);
            toast.error("Failed to delete search item");
        }
    };

    // 3. Add a Loading State
    if (searchHistory === null) {
        return (
            <div className='bg-black min-h-screen text-white'>
                <Navbar />
                <div className='flex justify-center items-center h-96'>
                    <div className='w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin'></div>
                </div>
            </div>
        );
    }

    // 4. Empty State now ONLY triggers if the API actually returned an empty array
    if (searchHistory.length === 0) {
        return (
            <div className='bg-black min-h-screen text-white'>
                <Navbar />
                <div className='max-w-6xl mx-auto px-4 py-8'>
                    <h1 className='text-3xl font-bold mb-8'>Search History</h1>
                    <div className='flex justify-center items-center h-96'>
                        <p className='text-xl text-gray-400'>No search history found</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='bg-black text-white min-h-screen'>
            <Navbar />

            <div className='max-w-6xl mx-auto px-4 py-8'>
                <h1 className='text-3xl font-bold mb-8'>Search History</h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {searchHistory.map((entry) => (
                        <div key={entry.id} className='bg-gray-800 p-4 rounded flex items-start'>
                            <img
                                src={SMALL_IMG_BASE_URL + entry.image}
                                alt='History image'
                                className='size-16 rounded-full object-cover mr-4'
                            />
                            <div className='flex flex-col'>
                                <span className='text-white text-lg'>{entry.title}</span>
                                <span className='text-gray-400 text-sm'>{formatDate(entry.createdAt)}</span>
                            </div>

                            <span
                                className={`py-1 px-3 min-w-20 text-center rounded-full text-sm ml-auto ${
                                    entry.searchType === "movie"
                                        ? "bg-red-600"
                                        : entry.searchType === "tv"
                                        ? "bg-blue-600"
                                        : "bg-green-600"
                                }`}
                            >
                                {entry.searchType[0].toUpperCase() + entry.searchType.slice(1)}
                            </span>
                            <Trash
                                className='size-5 ml-4 cursor-pointer hover:fill-red-600 hover:text-red-600'
                                onClick={() => handleDelete(entry)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchHistoryPage;