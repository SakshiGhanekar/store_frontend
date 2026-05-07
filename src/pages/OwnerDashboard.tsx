import React, { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Star, Users, MapPin, Loader2, Calendar } from "lucide-react";

const OwnerDashboard = () => {
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyStores();
  }, []);

  const fetchMyStores = async () => {
    try {
      const res = await api.get("/stores/my-store");
      setStores(res.data);
    } catch (error) {
      toast.error("Failed to fetch your store data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold mb-2">Owner Dashboard</h1>
        <p className="text-gray-400">Monitor your store Performance and customer feedback</p>
      </div>

      {stores.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <p className="text-gray-400">You don't have any stores assigned yet. Please contact the administrator.</p>
          </div>
      ) : (
          stores.map(store => (
              <div key={store.id} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="glass p-8 rounded-3xl col-span-2 flex justify-between items-center">
                          <div>
                            <h2 className="text-3xl font-bold mb-2">{store.name}</h2>
                            <p className="text-gray-400 flex items-center">
                                <MapPin className="w-4 h-4 mr-2 text-indigo-400" />
                                {store.address}
                            </p>
                          </div>
                      </div>
                      <div className="glass p-8 rounded-3xl flex flex-col items-center justify-center text-center">
                          <p className="text-gray-400 text-sm font-medium mb-1">Average Rating</p>
                          <div className="flex items-center space-x-2">
                            <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
                            <span className="text-5xl font-black">{store.averageRating.toFixed(1)}</span>
                          </div>
                          <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest font-bold">
                              From {store.raters.length} Reviews
                          </p>
                      </div>
                  </div>

                  <div className="glass rounded-3xl overflow-hidden">
                      <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
                          <div className="flex items-center space-x-3">
                              <Users className="w-5 h-5 text-indigo-400" />
                              <h3 className="font-bold text-lg">Ratings & Reviews</h3>
                          </div>
                      </div>
                      <div className="p-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                              {store.raters.map((r: any, idx: number) => (
                                  <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                      <div className="flex justify-between items-start mb-4">
                                          <div>
                                              <p className="font-bold text-white">{r.name}</p>
                                              <p className="text-xs text-gray-500">{r.email}</p>
                                          </div>
                                          <div className="flex items-center space-x-1 bg-amber-500/10 px-2 py-1 rounded-lg">
                                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                                              <span className="text-xs font-bold text-amber-500">{r.rating}</span>
                                          </div>
                                      </div>
                                      <div className="flex items-center text-[10px] text-gray-600 uppercase tracking-tighter">
                                          <Calendar className="w-3 h-3 mr-1" />
                                          {new Date(r.createdAt).toLocaleDateString()}
                                      </div>
                                  </div>
                              ))}
                              {store.raters.length === 0 && (
                                  <div className="col-span-full py-10 text-center text-gray-500 italic">
                                      No ratings yet for this store.
                                  </div>
                              )}
                          </div>
                      </div>
                  </div>
              </div>
          ))
      )}
    </div>
  );
};

export default OwnerDashboard;
