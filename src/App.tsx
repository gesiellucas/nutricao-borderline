import React from 'react';
import {
  Navbar,
  Footer,
  Hero,
  BodyImpact,
  DysregulationFlow,
  FullTable,
  Methods,
  NeuroQuote,
  FAQ,
  BlogSection
} from './components';

const App: React.FC = () => {
  return (
    <div className="font-sans bg-white selection:bg-teal-200 selection:text-teal-900">
      <Navbar />
      <Hero />
      <BodyImpact />
      <DysregulationFlow />
      <FullTable />
      <Methods />
      <NeuroQuote />
      <FAQ />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default App;
