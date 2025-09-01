const OrderHeader = () => {
  return (
    <div className="flex flex-col items-start gap-4 sm:gap-5 mb-6 sm:mb-8">
      <div className="flex items-center gap-3 sm:gap-4 w-full">
        <button className="text-gray-500 hover:text-blue-600 rounded-lg p-1.5 sm:p-2 hover:bg-blue-50 transition-all">
          <svg
            className="w-4 sm:w-5 h-4 sm:h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div className="flex flex-row sm:items-center gap-2 sm:gap-3 flex-1">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
            Order Request
          </h1>
          <span className="inline-flex px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-200 w-fit">
            ● COMPLETED
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3 w-full">
        <button className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 text-xs sm:text-sm font-medium transition-all whitespace-nowrap">
          Cancel order
        </button>
        <button className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300 text-xs sm:text-sm font-medium transition-all whitespace-nowrap">
          ⚠ Reject order
        </button>
        <button className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg border border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300 text-xs sm:text-sm font-medium transition-all whitespace-nowrap">
          Request discount
        </button>
        <button className="px-4 sm:px-8 py-2 sm:py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex-1 sm:flex-none shadow-lg shadow-blue-200">
          Approve Order
        </button>
      </div>
    </div>
  );
};

export default OrderHeader;
