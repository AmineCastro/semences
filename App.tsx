
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import HarvestAndLotManagement from './components/LotManagement';
import QualityControl from './components/QualityControl';
import Inventory from './components/Inventory';
import FructificationEvaluation from './components/FructificationEvaluation';
import SeedNeeds from './components/SeedNeeds';
import EvaluationProgram from './components/EvaluationProgram';
import Distribution from './components/Distribution';
import { Page } from './types';
import SpeciesManagement from './components/SpeciesManagement';
import ProvenanceManagement from './components/ProvenanceManagement';
import ProviderManagement from './components/ProviderManagement';
import SrsManagement from './components/SrsManagement';
import SeedTreatment from './components/SeedTreatment';
import RegionManagement from './components/RegionManagement';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'seed-needs':
        return <SeedNeeds />;
      case 'evaluation-program':
        return <EvaluationProgram />;
      case 'fructification-evaluation':
        return <FructificationEvaluation />;
      case 'harvest-and-lots':
        return <HarvestAndLotManagement />;
      case 'seed-treatment':
        return <SeedTreatment />;
      case 'quality-control':
        return <QualityControl />;
      case 'inventory':
        return <Inventory />;
      case 'distribution':
        return <Distribution />;
      case 'species-management':
        return <SpeciesManagement />;
      case 'provenance-management':
        return <ProvenanceManagement />;
      case 'region-management':
        return <RegionManagement />;
      case 'provider-management':
        return <ProviderManagement />;
      case 'srs-management':
        return <SrsManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
