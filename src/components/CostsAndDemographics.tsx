import {
  useCounterAnimation,
  formatNumber,
} from "../hooks/useCounterAnimation";

const CostsAndDemographics = () => {
  const totalSpent = useCounterAnimation(80000, 2500, 200);
  const budget = useCounterAnimation(80000, 2500, 400);
  const adSpaces = useCounterAnimation(50000, 2000, 600);
  const services = useCounterAnimation(30000, 2000, 800);
  const potentialReach = useCounterAnimation(3000000, 3000, 1000);
  const totalReach = useCounterAnimation(1200000, 3000, 1200);
  const dailyTraffic = useCounterAnimation(10000, 2000, 1400);

  return (
    <section className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:p-8 hover:shadow-md transition-all">
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
        <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
          Costs & Demographics
        </h2>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg border border-emerald-200 hover:shadow-md transition-all">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-base sm:text-lg mx-auto mb-3 shadow-lg">
            $
          </div>
          <label className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Total Spent
          </label>
          <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
            <span className="text-gray-400 line-through text-sm sm:text-base">
              $100,000
            </span>
            <span className="text-xl sm:text-2xl font-bold text-gray-900 font-mono">
              ${formatNumber(totalSpent)}
            </span>
            <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-2 py-1 rounded border border-emerald-300">
              20% OFF
            </span>
          </div>
        </div>

        <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200 hover:shadow-md transition-all">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base sm:text-lg mx-auto mb-3 shadow-lg">
            B
          </div>
          <label className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Budget
          </label>
          <div className="text-xl sm:text-2xl font-bold text-gray-900 font-mono">
            ${formatNumber(budget)}
          </div>
          <div className="text-xs sm:text-sm text-gray-500">of $100,000</div>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(budget / 100000) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200 sm:col-span-2 lg:col-span-1 hover:shadow-md transition-all">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-base sm:text-lg mx-auto mb-3 shadow-lg">
            A
          </div>
          <label className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Ad Spaces/Services
          </label>
          <div className="flex justify-center gap-4">
            <div className="text-center">
              <div className="text-lg sm:text-xl font-bold text-gray-900 font-mono">
                ${formatNumber(adSpaces)}
              </div>
              <div className="text-xs text-gray-500">Spaces</div>
            </div>
            <div className="text-center">
              <div className="text-lg sm:text-xl font-bold text-gray-600 font-mono">
                ${formatNumber(services)}
              </div>
              <div className="text-xs text-gray-500">Services</div>
            </div>
          </div>
        </div>
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <div className="space-y-4 sm:space-y-6">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b border-blue-200 pb-2">
            Reach Statistics
          </h3>
          <div className="space-y-3 sm:space-y-4">
            <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Potential Reach
              </span>
              <span className="font-bold text-gray-900 text-sm sm:text-base font-mono">
                {formatNumber(potentialReach)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Total Reach
              </span>
              <span className="font-bold text-gray-900 text-sm sm:text-base font-mono">
                {formatNumber(totalReach)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b border-purple-200 pb-2">
            Demographics
          </h3>
          <div className="space-y-3 sm:space-y-4">
            <div className="flex justify-between items-center p-3 sm:p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-blue-100">
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Gender Split
              </span>
              <div className="flex gap-3 sm:gap-4">
                <span className="text-blue-600 font-medium flex items-center gap-1 text-xs sm:text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>♂ 25%
                </span>
                <span className="text-rose-600 font-medium flex items-center gap-1 text-xs sm:text-sm">
                  <div className="w-2 h-2 bg-rose-500 rounded-full"></div>♀ 75%
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Daily Traffic
              </span>
              <span className="font-bold text-gray-900 text-sm sm:text-base font-mono">
                {formatNumber(dailyTraffic)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Generations */}
      <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-4 sm:mb-6">
          Generation Distribution
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              icon: "🚶",
              label: "Gen X",
              percentage: "25%",
              color: "bg-gradient-to-br from-slate-500 to-slate-600",
            },
            {
              icon: "🧑",
              label: "Millennials",
              percentage: "25%",
              color: "bg-gradient-to-br from-blue-500 to-blue-600",
            },
            {
              icon: "👱",
              label: "Gen Z",
              percentage: "25%",
              color: "bg-gradient-to-br from-purple-500 to-purple-600",
            },
            {
              icon: "⏰",
              label: "Gen Alpha",
              percentage: "25%",
              color: "bg-gradient-to-br from-emerald-500 to-emerald-600",
            },
          ].map((gen, index) => (
            <div
              key={index}
              className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all"
            >
              <div
                className={`w-8 sm:w-10 h-8 sm:h-10 ${gen.color} rounded-lg flex items-center justify-center text-white text-sm sm:text-base mx-auto mb-2 sm:mb-3 shadow-lg`}
              >
                {gen.icon}
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-700">
                {gen.label}
              </div>
              <div className="text-base sm:text-lg font-bold text-gray-900">
                {gen.percentage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CostsAndDemographics;
