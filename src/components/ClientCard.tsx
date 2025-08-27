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
    <section className="bg-white rounded-lg border border-gray-200 p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
          Client Information
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Company
          </label>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              {company.substring(0, 2)}
            </div>
            <p className="text-xl lg:text-2xl font-bold text-gray-900">
              {company}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Campaign Duration
          </label>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-gray-400"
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
            <p className="text-lg font-semibold text-gray-900">
              {campaignStart} - {campaignEnd}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientCard;
