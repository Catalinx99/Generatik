import React from "react";

interface ClientCardProps {
  company: string;
  campaignStart: string;
  campaignEnd: string;
}

const ClientCard: React.FC<ClientCardProps> = ({
  company,
  campaignStart,
  campaignEnd,
}) => {
  return (
    <section className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:p-8 hover:shadow-md transition-all">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
          Client Information
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
            Company
          </label>
          <div className="flex items-center gap-3">
            <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg">
              {company.substring(0, 2)}
            </div>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              {company}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
            Campaign Duration
          </label>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 sm:w-5 h-4 sm:h-5 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm sm:text-lg font-semibold text-gray-900">
              {campaignStart} - {campaignEnd}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientCard;
