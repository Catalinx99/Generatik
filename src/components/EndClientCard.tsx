interface EndClient {
  id: number;
  brandName: string;
  industryCategory: string;
  color: string;
}

const endClients: EndClient[] = [
  {
    id: 1,
    brandName: "Elseve",
    industryCategory: "Cosmetics & Toiletries",
    color: "bg-gray-700",
  },
  {
    id: 2,
    brandName: "Garnier",
    industryCategory: "Beauty & Personal Care",
    color: "bg-gray-600",
  },
  {
    id: 3,
    brandName: "L'Oréal Paris",
    industryCategory: "Luxury Cosmetics",
    color: "bg-gray-800",
  },
];

const EndClientCard = () => {
  return (
    <section className="bg-white rounded-lg border border-gray-200 p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
          End Clients{" "}
          <span className="text-gray-500 font-normal">
            ({endClients.length})
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {endClients.map((client) => (
          <div
            key={client.id}
            className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="space-y-4">
              <div
                className={`w-10 h-10 ${client.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}
              >
                {client.brandName.substring(0, 1)}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Brand Name
                  </label>
                  <p className="font-semibold text-gray-900 text-base">
                    {client.brandName}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Industry Category
                  </label>
                  <p className="font-medium text-gray-700 text-sm">
                    {client.industryCategory}
                  </p>
                </div>
              </div>

              <button className="text-gray-700 hover:text-gray-900 text-sm font-medium hover:underline transition-all flex items-center gap-1">
                View Details
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EndClientCard;
