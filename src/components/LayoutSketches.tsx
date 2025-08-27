const LayoutSketches = () => {
  return (
    <section className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Layout Sketches <span className="text-gray-500 font-normal">(3)</span>
        </h3>
        <div className="flex gap-2">
          <button className="text-gray-700 hover:text-gray-900 text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all whitespace-nowrap">
            ⬇ Download All
          </button>
          <button className="text-gray-700 hover:text-gray-900 text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all whitespace-nowrap">
            👁 Show All
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
        <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-6 h-6 text-gray-500"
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
        <p className="text-gray-600 font-medium">
          Layout sketches preview area
        </p>
        <p className="text-gray-500 text-sm mt-2">Upload or drag files here</p>
      </div>
    </section>
  );
};

export default LayoutSketches;
