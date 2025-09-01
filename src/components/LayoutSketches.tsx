import { useCounterAnimation } from "../hooks/useCounterAnimation";

const LayoutSketches = () => {
  const sketchCount = useCounterAnimation(3, 800, 100);

  return (
    <section className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-all">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
          Layout Sketches{" "}
          <span className="text-gray-500 font-normal font-mono">
            ({sketchCount})
          </span>
        </h3>
        <div className="flex flex-wrap gap-2">
          <button className="text-purple-600 hover:text-purple-700 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all whitespace-nowrap">
            ⬇ Download All
          </button>
          <button className="text-blue-600 hover:text-blue-700 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all whitespace-nowrap">
            👁 Show All
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-6 sm:p-8 text-center border-2 border-dashed border-blue-200 hover:border-blue-300 transition-all">
        <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg">
          <svg
            className="w-5 sm:w-6 h-5 sm:h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <p className="text-gray-600 font-medium text-sm sm:text-base">
          Layout sketches preview area
        </p>
        <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2">
          Upload or drag files here
        </p>
      </div>
    </section>
  );
};

export default LayoutSketches;
