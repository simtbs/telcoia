import React from 'react';
import { MapPin, Calendar, Ruler } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DeclarationModal from '@/components/DeclarationModal';

const CableCard = ({ cable, onUpdate }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Determiniamo se il lavoro è già stato completato/approvato su Xano
  const isApproved = cable.status === 'approved' || cable.status === 'completato';

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="p-4 md:p-6 space-y-4">
          <div className="flex items-start justify-between">
            {/* Codice Cliente da Xano */}
            <span className="text-sm font-bold text-[#0062FF] bg-blue-50 px-2.5 py-1 rounded-md tracking-wide">
              {cable.code || 'N/A'}
            </span>
            
            {isApproved && (
              <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                Approvato
              </span>
            )}
          </div>
          
          <div className="space-y-3 py-1">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-gray-500" />
              </div>
              {/* Nome Cantiere da Xano */}
              <span className="text-base text-gray-800 font-medium leading-tight pt-1">
                {cable.location || 'Posizione non specificata'}
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-gray-500" />
              </div>
              <span className="text-sm text-gray-600 pt-0.5">
                {cable.installation_date}
              </span>
            </div>
          </div>
          
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="w-full h-12 text-base bg-[#0062FF] hover:bg-[#0052D9] text-white font-semibold rounded-lg shadow-sm transition-all"
            disabled={isApproved}
          >
            <Ruler className="w-5 h-5 mr-2" />
            {isApproved ? 'Lavoro Completato' : 'DICHIARA METRI'}
          </Button>
        </div>
      </div>

      <DeclarationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        cable={cable} // Passa l'intero oggetto cantiere al Modal
        onSuccess={onUpdate} // Ricarica la lista dopo l'invio
      />
    </>
  );
};

export default CableCard;