import { useCounterAnimation } from "../hooks/useCounterAnimation";

const KeyVisuals = () => {
  const visualCount = useCounterAnimation(3, 800, 100);
  const pendingCount = useCounterAnimation(1, 600, 200);
  const approvedCount = useCounterAnimation(1, 600, 300);
  const rejectedCount = useCounterAnimation(1, 600, 400);

  return (
    <section className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-all">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
          Key Visuals{" "}
          <span className="text-gray-500 font-normal font-mono">
            ({visualCount})
          </span>
        </h3>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded font-medium border border-amber-200">
            ● PENDING <span className="font-mono">({pendingCount})</span>
          </span>
          <span className="bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded font-medium border border-emerald-200">
            ● APPROVED <span className="font-mono">({approvedCount})</span>
          </span>
          <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded font-medium border border-red-200">
            ● REJECTED <span className="font-mono">({rejectedCount})</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="aspect-video rounded-lg overflow-hidden border-2 border-emerald-200 hover:border-emerald-300 hover:shadow-lg transition-all group">
          <img
            src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80"
            alt="Campaign Visual 1"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform"
          />
        </div>

        <div className="aspect-video rounded-lg overflow-hidden border-2 border-blue-200 hover:border-blue-300 hover:shadow-lg transition-all group">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
            alt="Campaign Visual 2"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform"
          />
        </div>

        <div className="aspect-video rounded-lg overflow-hidden border-2 border-purple-200 hover:border-purple-300 sm:col-span-2 relative group">
          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
            alt="Main Campaign Visual"
            className="object-cover w-full h-full blur-sm"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <button className="bg-white hover:bg-blue-50 text-blue-600 hover:text-blue-700 font-medium px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg transition-all text-sm border border-blue-200 hover:border-blue-300 shadow-lg">
              Show More Visuals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyVisuals;
