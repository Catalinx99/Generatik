import Navbar from "./components/Navbar";
import OrderHeader from "./components/OrderHeader";
import ClientCard from "./components/ClientCard";
import EndClientCard from "./components/EndClientCard";
import CostsAndDemographics from "./components/CostsAndDemographics";
import KeyVisuals from "./components/KeyVisuals";
import LayoutSketches from "./components/LayoutSketches";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-8xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-4 sm:space-y-6 lg:space-y-8">
            <OrderHeader />

            <ClientCard
              company="L'ORÉAL"
              campaignStart="01.07.2024"
              campaignEnd="31.07.2024"
            />

            <EndClientCard />

            <CostsAndDemographics />
          </div>

          {/* Sidebar */}
          <aside className="w-full xl:w-[600px] space-y-4 sm:space-y-6 lg:space-y-8">
            <KeyVisuals />
            <LayoutSketches />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
