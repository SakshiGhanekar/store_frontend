import React, { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Search, Star, MapPin, Loader2, Store } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {
  const [stores, setStores] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [myRatings, setMyRatings] = useState<any[]>([]);

  useEffect(() => {
    fetchStores();
    fetchMyRatings();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores");
      setStores(res.data);
    } catch (error) {
      toast.error("Failed to fetch stores");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRatings = async () => {
      try {
          const res = await api.get("/ratings/me");
          setMyRatings(res.data);
      } catch (e) {}
  }

  const handleRate = async (storeId: string, rating: number) => {
    try {
      await api.put("/ratings", { storeId, rating });
      toast.success("Rating submitted!");
      fetchStores();
      fetchMyRatings();
    } catch (error) {
      toast.error("Failed to rate store");
    }
  };

  const filteredStores = stores.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2">Discover Stores</h1>
          <p className="text-gray-400">Find and rate the best stores in your area</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            className="input-field pl-12 w-full py-3"
            placeholder="Search by name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => {
            const myPrevRating = myRatings.find(r => r.storeId === store.id)?.rating || 0;
            return (
              <StoreCard 
                key={store.id} 
                store={store} 
                myRating={myPrevRating}
                onRate={(rating) => handleRate(store.id, rating)} 
              />
            );
          })}
        </div>
      )}
      
      {filteredStores.length === 0 && !loading && (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No stores found matching your search</p>
          </div>
      )}
    </div>
  );
};

const StoreCard = ({ store, onRate, myRating }: any) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="glass rounded-2xl overflow-hidden group hover:border-indigo-500/50 transition-all duration-300">
      <div className="h-40 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 relative flex items-center justify-center">
         <Store className="w-16 h-16 text-indigo-400 opacity-20 group-hover:scale-110 transition-transform duration-500" />
         <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 border border-white/10">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-bold text-sm">{typeof store.averageRating === 'number' && !isNaN(store.averageRating) ? store.averageRating.toFixed(1) : '0.0'}</span>
         </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{store.name}</h3>
        <p className="text-gray-400 text-sm flex items-start mb-6">
          <MapPin className="w-4 h-4 mt-0.5 mr-1 flex-shrink-0 text-indigo-400" />
          {store.address}
        </p>

        <div className="pt-6 border-t border-white/5">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3">
                {myRating > 0 ? 'Your Rating' : 'Rate this store'}
            </p>
            <div className="flex items-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => onRate(star)}
                className="transition-all transform hover:scale-125 focus:outline-none"
                >
                <Star
                    className={`w-6 h-6 ${
                    (hoverRating || myRating) >= star
                        ? "text-amber-500 fill-amber-500"
                        : "text-gray-700"
                    }`}
                />
                </button>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
