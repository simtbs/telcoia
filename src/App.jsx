import React from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/toaster';
import OperatorPage from '@/components/OperatorPage';
import WorksPage from '@/components/WorksPage';
import AdminPage from '@/components/AdminPage';
import Header from '@/components/Header';

function App() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('operator');

  return (
    <>
      <Helmet>
        <title>TELCOIA | Gestione cantieri web</title>
        <meta name="description" content="Professional telecom cable management web application for operators and administrators." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Helmet>
      
      <div className="min-h-screen bg-[#F4F7FA] pb-20 md:pb-0">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        
        <div className="container mx-auto px-3 md:px-4 py-4 md:py-6 max-w-7xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-6 bg-white shadow-sm h-12 rounded-xl">
              <TabsTrigger 
                value="operator"
                className="data-[state=active]:bg-[#0062FF] data-[state=active]:text-white transition-all h-10 rounded-lg text-sm md:text-base"
              >
                Operatore
              </TabsTrigger>
              <TabsTrigger 
                value="works"
                className="data-[state=active]:bg-[#0062FF] data-[state=active]:text-white transition-all h-10 rounded-lg text-sm md:text-base"
              >
                Lavori
              </TabsTrigger>
              <TabsTrigger 
                value="admin"
                className="data-[state=active]:bg-[#0062FF] data-[state=active]:text-white transition-all h-10 rounded-lg text-sm md:text-base"
              >
                Admin
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="operator" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
              <OperatorPage />
            </TabsContent>
            
            <TabsContent value="works" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
              <WorksPage searchTerm={searchTerm} />
            </TabsContent>
            
            <TabsContent value="admin" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
              <AdminPage searchTerm={searchTerm} />
            </TabsContent>
          </Tabs>
        </div>
        
        <Toaster />
      </div>
    </>
  );
}

export default App;