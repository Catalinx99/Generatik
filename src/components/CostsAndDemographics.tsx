const CostsAndDemographics = () => {
  return (
    <section className="bg-white rounded-lg border border-gray-200 p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
          Costs & Demographics
        </h2>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-100">
          <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
            $
          </div>
          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Total Spent
          </label>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-gray-400 line-through text-base">
              $100,000
            </span>
            <span className="text-2xl font-bold text-gray-900">$80,000</span>
            <span className="bg-green-50 text-green-700 text-xs font-medium px-2 py-1 rounded border border-green-200">
              20% OFF
            </span>
          </div>
        </div>

        <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-100">
          <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
            B
          </div>
          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Budget
          </label>
          <div className="text-2xl font-bold text-gray-900">$80,000</div>
          <div className="text-sm text-gray-500">of $100,000</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div
              className="bg-gray-700 h-2 rounded-full"
              style={{ width: "80%" }}
            ></div>
          </div>
        </div>

        <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-100">
          <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
            A
          </div>
          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Ad Spaces/Services
          </label>
          <div className="flex justify-center gap-4">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">$50,000</div>
              <div className="text-xs text-gray-500">Spaces</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-600">$30,000</div>
              <div className="text-xs text-gray-500">Services</div>
            </div>
          </div>
        </div>
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="font-semibold text-gray-900 text-base border-b border-gray-200 pb-2">
            Reach Statistics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">
                Potential Reach
              </span>
              <span className="font-bold text-gray-900 text-base">
                3,000,000
              </span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">
                Total Reach
              </span>
              <span className="font-bold text-gray-900 text-base">
                1,200,000
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-semibold text-gray-900 text-base border-b border-gray-200 pb-2">
            Demographics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">
                Gender Split
              </span>
              <div className="flex gap-4">
                <span className="text-gray-700 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>♂ 25%
                </span>
                <span className="text-gray-700 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>♀ 75%
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">
                Daily Traffic
              </span>
              <span className="font-bold text-gray-900 text-base">10,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Generations */}
      <div className="mt-10 pt-8 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 text-base mb-6">
          Generation Distribution
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: "🚶",
              label: "Gen X",
              percentage: "25%",
              color: "bg-gray-600",
            },
            {
              icon: "🧑",
              label: "Millennials",
              percentage: "25%",
              color: "bg-gray-700",
            },
            {
              icon: "👱",
              label: "Gen Z",
              percentage: "25%",
              color: "bg-gray-800",
            },
            {
              icon: "⏰",
              label: "Gen Alpha",
              percentage: "25%",
              color: "bg-gray-500",
            },
          ].map((gen, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div
                className={`w-10 h-10 ${gen.color} rounded-lg flex items-center justify-center text-white text-base mx-auto mb-3`}
              >
                {gen.icon}
              </div>
              <div className="text-sm font-medium text-gray-700">
                {gen.label}
              </div>
              <div className="text-lg font-bold text-gray-900">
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
