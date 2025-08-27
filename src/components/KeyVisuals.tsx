const KeyVisuals = () => {
  return (
    <section className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Key Visuals <span className="text-gray-500 font-normal">(3)</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-medium">
            ● PENDING (1)
          </span>
          <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded font-medium border border-green-200">
            ● APPROVED (1)
          </span>
          <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded font-medium border border-red-200">
            ● REJECTED (1)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 hover:shadow-sm transition-all">
          <img
            src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80"
            alt="Campaign Visual 1"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 hover:shadow-sm transition-all">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
            alt="Campaign Visual 2"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 col-span-2 relative">
          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
            alt="Main Campaign Visual"
            className="object-cover w-full h-full blur-sm"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <button className="bg-white hover:bg-gray-50 text-gray-900 font-medium px-6 py-2 rounded-lg transition-all">
              Show More Visuals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyVisuals;
