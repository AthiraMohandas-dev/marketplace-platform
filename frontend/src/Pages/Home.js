import { useEffect, useState } from "react";
import Posts from '../Components/Posts/Posts';
import { getListings } from "../services/listingService";
import Header from '../Components/Header/Header';
import Banner from '../Components/Banner/Banner';
import { getFavorites, addFavorite, removeFavorite } from "../services/favoriteService";
import { useAuth } from "../services/authContext";

function Home() {
    const { user, loading: authLoading } = useAuth();

    const [posts, setPosts] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [loadingFavorites, setLoadingFavorites] = useState(false);
    const [favoriteIds, setFavoriteIds] = useState([]);


    // Fetch fresh recommendations
    useEffect(() => {
        const getPosts = async () => {
            try {
                const response = await getListings();
                setPosts(response);
            } catch (error) {
                console.error("Error fetching listings:", error);
            } finally {
                setLoadingPosts(false);
            }
        };

        getPosts();
    }, []);

    // Fetch favorites only when logged in
    useEffect(() => {
        if (authLoading) return;

        if (!user) {
            setFavorites([]);
            return;
        }

        const getFavorite = async () => {
            setLoadingFavorites(true);

            try {
                const response = await getFavorites();
                setFavorites(response);
                setFavoriteIds(response.map((item) => item.id));
            } catch (error) {
                console.error("Error fetching favorites:", error);
            } finally {
                setLoadingFavorites(false);
            }
        };

        getFavorite();
    }, [user, authLoading]);


    const toggleFavorite = async (listingId) => {

        const isFavorite = favoriteIds.includes(listingId);


        try {
            if (isFavorite) {
                await removeFavorite(listingId);

                setFavoriteIds(prev =>
                    prev.filter(id => id !== listingId)
                );

                setFavorites(prev =>
                    prev.filter(item => item.id !== listingId)
                );

            } else {
                await addFavorite(listingId);

                setFavoriteIds(prev => [...prev, listingId]);

                const favoritePost = posts.find(
                    item => item.id === listingId
                );

                if (favoritePost) {
                    setFavorites(prev => [...prev, favoritePost]);
                }
            }

        } catch (error) {
            console.error("Error updating favorite:", error);
        }
    };

    return (
        <div className="homeParentDiv">
            <Header />
            <Banner />
            <div>
                <Posts
                    title="Fresh recommendations"
                    posts={posts}
                    loading={loadingPosts}
                    onToggleFavorite={toggleFavorite}
                />

                {user && (
                    <Posts
                        title="My Favorites"
                        posts={favorites}
                        loading={loadingFavorites}
                        favoriteIds={favoriteIds}
                        onToggleFavorite={toggleFavorite}
                    />
                )}
            </div>
        </div >
    );
}

export default Home;
