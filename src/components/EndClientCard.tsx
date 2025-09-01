import { useCounterAnimation } from "../hooks/useCounterAnimation";
import { useState } from "react";

interface EndClient {
  id: number;
  brandName: string;
  industryCategory: string;
  color: string;
  description?: string;
  foundedYear?: number;
  headquarters?: string;
  website?: string;
}

const endClients: EndClient[] = [
  {
    id: 1,
    brandName: "Elseve",
    industryCategory: "Cosmetics & Toiletries",
    color: "bg-gradient-to-br from-purple-500 to-purple-600",
    description:
      "Premium hair care brand focused on innovative formulations and quality ingredients.",
    foundedYear: 1973,
    headquarters: "Paris, France",
    website: "www.elseve.com",
  },
  {
    id: 2,
    brandName: "Garnier",
    industryCategory: "Beauty & Personal Care",
    color: "bg-gradient-to-br from-green-500 to-green-600",
    description:
      "Natural beauty brand committed to sustainable and eco-friendly products.",
    foundedYear: 1904,
    headquarters: "Paris, France",
    website: "www.garnier.com",
  },
  {
    id: 3,
    brandName: "L'Oréal Paris",
    industryCategory: "Luxury Cosmetics",
    color: "bg-gradient-to-br from-rose-500 to-rose-600",
    description:
      "World's leading luxury cosmetics brand with innovative beauty solutions.",
    foundedYear: 1909,
    headquarters: "Clichy, France",
    website: "www.loreal-paris.com",
  },
];

const EndClientCard = () => {
  const clientCount = useCounterAnimation(endClients.length, 1000, 100);
  const [selectedClient, setSelectedClient] = useState<EndClient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (client: EndClient) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedClient(null);
  };

  return (
    <>
      <section className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:p-8 hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
            End Clients{" "}
            <span className="text-gray-500 font-normal font-mono">
              ({clientCount})
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {endClients.map((client) => (
            <div
              key={client.id}
              className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-purple-200 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="space-y-3 sm:space-y-4">
                <div
                  className={`w-8 sm:w-10 h-8 sm:h-10 ${client.color} rounded-lg flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg`}
                >
                  {client.brandName.substring(0, 1)}
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Brand Name
                    </label>
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">
                      {client.brandName}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Industry Category
                    </label>
                    <p className="font-medium text-gray-700 text-xs sm:text-sm">
                      {client.industryCategory}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => openModal(client)}
                  className="text-purple-600 hover:text-purple-700 text-xs sm:text-sm font-medium hover:underline transition-all flex items-center gap-1 group-hover:translate-x-1"
                >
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

      {/* Modal */}
      {isModalOpen && selectedClient && (
        <div className="fixed inset-0  bg-opacity-20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto shadow-6xl">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 ${selectedClient.color} rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                  >
                    {selectedClient.brandName.substring(0, 1)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {selectedClient.brandName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {selectedClient.industryCategory}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">
                    Description
                  </label>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedClient.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                      Founded Year
                    </label>
                    <p className="font-semibold text-gray-900">
                      {selectedClient.foundedYear}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                      Headquarters
                    </label>
                    <p className="font-semibold text-gray-900">
                      {selectedClient.headquarters}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                      Website
                    </label>
                    <a
                      href={`https://${selectedClient.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                    >
                      {selectedClient.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors">
                  Contact Client
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EndClientCard;
