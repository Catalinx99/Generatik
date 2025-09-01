const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-3 sm:px-6 lg:px-8 py-3 sm:py-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <input
            className="bg-gray-50 rounded-lg px-3 sm:px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all w-32 sm:w-48 md:w-64 lg:w-80"
            placeholder="Search..."
          />
          <div className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button className="relative p-1.5 sm:p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all">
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
              d="M15 17h5l-5 5c-1.05-1.4-2.47-2.6-5-2.6V17z"
            />
          </svg>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
        </button>

        <button className="hidden sm:block p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all">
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
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-gray-200">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="User Avatar"
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-full border-2 border-blue-200 hover:border-blue-300 transition-all cursor-pointer"
          />
          <div className="hidden md:block">
            <p className="font-medium text-gray-800 text-sm">Sarah Johnson</p>
            <p className="text-xs text-gray-500">Marketing Manager</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
