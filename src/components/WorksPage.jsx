import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Ruler, Cable, ArrowRightLeft, Calendar } from 'lucide-react';
import CableCard from '@/components/CableCard';
import { useToast } from '@/components/ui/use-toast';

const WorksPage = ({ searchTerm }) => {
  const [cables, setCables] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedCable, setSelectedCable] = React.useState(null); // Stato per il modal
  const { toast } = useToast();

  React.useEffect(() => {
    fetchCables();
  }, []);

  const fetchCables = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/work_logs`);
      const data = await response.json();

      const mappedData = data.map(item => ({
        id: item.id,
        code: item.cable_code || "Codice Mancante",
        location: item._projects?.name || "Indirizzo non specificato",
        installation_date: new Date(item.created_at).toLocaleDateString('it-IT'),
        status: item.status,
        // Dati aggiuntivi per il modal (assicurati che i nomi corrispondano al database)
        start_point: item.start_point || "N/D",
        end_point: item.end_point || "N/D",
        calculated_length: item.calculated_length || "0",
        cable_type: item.cable_type || "N/D"
      }));

      setCables(mappedData);
    } catch (error) {
      console.error("Errore nel caricamento dei lavori:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCables = cables.filter(cable => 
    cable.code.toLowerCase().includes(searchTerm.toLowerCase()) || 
    cable.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0062FF]"></div>
        <p className="text-gray-500 text-sm animate-pulse">Caricamento lavori...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Lavori Assegnati</h2>
          <p className="text-sm text-gray-600 mt-0.5">Gestisci le lavorazioni assegnate</p>
        </div>
        <div className="bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-xl shadow-sm border border-gray-100">
          <span className="text-xs md:text-sm text-gray-600 mr-1">Totale:</span>
          <span className="text-base md:text-lg font-bold text-[#0062FF]">{filteredCables.length}</span>
        </div>
      </div>

      {filteredCables.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
          <p className="text-gray-500">Nessun lavoro trovato con questo filtro</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {filteredCables.map((cable, index) => (
            <motion.div 
              key={cable.id} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCable(cable)} // Apre il modal al click sulla card
              className="cursor-pointer"
            >
              <CableCard cable={cable} onUpdate={fetchCables} />
            </motion.div>
          ))}
        </div>
      )}

      {/* --- MODAL DETTAGLI --- */}
      <AnimatePresence>
        {selectedCable && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCable(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative z-10 border border-gray-100"
            >
              {/* Header Modal */}
              <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-bold text-gray-900">Dettagli Cavo</h3>
                <button 
                  onClick={() => setSelectedCable(null)}
                  className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Contenuto Dettagli */}
              <div className="p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0062FF]">
                    <Cable size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-gray-400">Codice Cavo</p>
                    <p className="text-lg font-bold text-gray-900 leading-tight">{selectedCable.code}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 py-2">
                  <div className="flex items-start gap-3">
                    <ArrowRightLeft size={18} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Tratta</p>
                      <p className="text-sm font-medium text-gray-800">{selectedCable.start_point} → {selectedCable.end_point}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Ruler size={18} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Lunghezza Calcolata</p>
                      <p className="text-sm font-medium text-gray-800">{selectedCable.calculated_length} metri</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Indirizzo / Progetto</p>
                      <p className="text-sm font-medium text-gray-800">{selectedCable.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Data Assegnazione</p>
                      <p className="text-sm font-medium text-gray-800">{selectedCable.installation_date}</p>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-500 uppercase">Tipologia</span>
                    <span className="px-2.5 py-1 bg-[#0062FF]/10 text-[#0062FF] text-xs font-bold rounded-lg">
                      {selectedCable.cable_type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pulsante Chiusura */}
              <div className="p-4 bg-gray-50/50 border-t border-gray-50">
                <button 
                  onClick={() => setSelectedCable(null)}
                  className="w-full py-2.5 bg-[#0062FF] hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md shadow-blue-200"
                >
                  Ho capito
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorksPage;