const OrderHeader = () => {
  return (
    <div className="flex flex-col items-start gap-5 mb-8">
      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-gray-700 rounded-lg p-2 hover:bg-gray-50 transition-all">
          <svg
            className="w-5 h-5"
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
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Order Request
          </h1>
          <span className="inline-flex px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-200">
            ● COMPLETED
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 text-sm font-medium transition-all whitespace-nowrap">
          Cancel order
        </button>
        <button className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 text-sm font-medium transition-all whitespace-nowrap">
          ⚠ Reject order
        </button>
        <button className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 text-sm font-medium transition-all whitespace-nowrap">
          💰 Request discount
        </button>
        <button className="px-8 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium transition-all whitespace-nowrap">
          Approve Order
        </button>
      </div>
    </div>
  );
};

export default OrderHeader;
