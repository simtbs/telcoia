import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Loader2, Ruler, MapPin, ChevronDown, ChevronUp, Construction, Cable, Network, FileText, Camera, X } from 'lucide-react';

const CollapsibleSection = ({ title, icon: Icon, isOpen, onToggle, children, summary }) => (
  <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm mb-3">
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isOpen ? 'bg-[#0062FF] text-white' : 'bg-gray-100 text-gray-500'}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="text-left">
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          {summary && <p className="text-xs text-gray-500 mt-0.5">{summary}</p>}
        </div>
      </div>
      {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
    </button>
    
    {isOpen && (
      <div className="p-4 border-t border-gray-100 space-y-4 animate-in slide-in-from-top-2 duration-200">
        {children}
      </div>
    )}
  </div>
);

const DeclarationModal = ({ isOpen, onClose, cable, onSuccess }) => {
  const [loading, setLoading] = React.useState(false);
  const [openSection, setOpenSection] = React.useState('posa');
  const { toast } = useToast();

  // Form States
  const [formData, setFormData] = React.useState({
    // Posa Cavo
    cavoTubazione: '',
    cavoInfascettato: '',
    tipologiaCavo: 'CPR', // Default value
    
    // Giunzione
    posaPte: false,
    giunzionePte: false,
    
    // Opere Civili
    posaTubazionePvc: '',
    posaCanalettaVtr: '',
    posaMicrotubo: '',
    scavoAsfalto: '',
    scavoTerreno: '',
    ripristinoPregiato: '',
    ricercaPozzetto: '',
    puliziaPozzetto: '',
    ripristinoTubazione: '',
    
    // Note
    note: '',
    
    // Foto
    photos: []
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePhotoUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newPhotos = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...newPhotos]
      }));
    }
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const calculateTotalMeters = () => {
    const tubazione = parseFloat(formData.cavoTubazione) || 0;
    const infascettato = parseFloat(formData.cavoInfascettato) || 0;
    return (tubazione + infascettato).toFixed(2);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Pulsante cliccato! Inizio preparazione dati...");
  setLoading(true);

  const itemsToSend = [];
  const tipoCavo = formData.tipologiaCavo;

  try {
    // --- 1. POSA CAVO ---
    if (parseFloat(formData.cavoTubazione) > 0) {
      let idPrezzo;
      if (tipoCavo === 'CPR') idPrezzo = 1; 
      if (tipoCavo === 'Microcavo') idPrezzo = 3;
      if (tipoCavo === 'Multifibra') idPrezzo = 4;
      if (idPrezzo) itemsToSend.push({ id_prezzo: idPrezzo, quantita: parseFloat(formData.cavoTubazione) });
    }

    if (parseFloat(formData.cavoInfascettato) > 0) {
      itemsToSend.push({ id_prezzo: 2, quantita: parseFloat(formData.cavoInfascettato) });
    }

    // --- 2. GIUNZIONI ---
    if (formData.posaPte) itemsToSend.push({ id_prezzo: 5, quantita: 1 });
    if (formData.giunzionePte) itemsToSend.push({ id_prezzo: 6, quantita: 1 });

    // --- 3. OPERE CIVILI ---
    const civiliMapping = {
      posaTubazionePvc: 7, posaCanalettaVtr: 8, posaMicrotubo: 9,
      scavoAsfalto: 10, scavoTerreno: 11, ripristinoPregiato: 12,
      ricercaPozzetto: 13, ripristinoTubazione: 14
    };

    Object.keys(civiliMapping).forEach(key => {
      if (parseFloat(formData[key]) > 0) {
        itemsToSend.push({ id_prezzo: civiliMapping[key], quantita: parseFloat(formData[key]) });
      }
    });

    console.log("Pacchetto da inviare a Xano:", itemsToSend);

    if (itemsToSend.length === 0) {
      toast({
        title: "Attenzione",
        description: "Inserisci almeno una lavorazione.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    // Chiamata API
    const response = await fetch(`${import.meta.env.VITE_API_URL}/dichiara_lavoro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        work_logs_id: cable.id,
        items: itemsToSend
      }),
    });

    if (response.ok) {
      toast({ title: "Successo!", description: "Dichiarazione salvata correttamente." });
      onSuccess();
      onClose();
    } else {
      const errorData = await response.json();
      console.error("Errore Xano:", errorData);
      toast({ 
        title: "Errore API", 
        description: "Xano ha rifiutato i dati. Controlla il Function Stack.",
        variant: "destructive" 
      });
    }
  } catch (error) {
    console.error("Errore connessione:", error);
    toast({ 
      title: "Errore di connessione", 
      description: "Assicurati che l'URL nel file .env sia corretto.",
      variant: "destructive" 
    });
  } finally {
    setLoading(false);
  }
};

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg p-0 gap-0 overflow-hidden bg-white max-h-[100dvh] flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-white z-10">
          <DialogHeader>
            <DialogTitle className="text-lg md:text-xl flex items-center justify-between">
              <span>Nuova Dichiarazione</span>
              <span className="text-sm font-normal text-[#0062FF] bg-blue-50 px-2 py-1 rounded">
                {cable.code}
              </span>
            </DialogTitle>
            <DialogDescription className="text-sm mt-1 line-clamp-1">
              {cable.location}
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50/30">
          <form id="declaration-form" onSubmit={handleSubmit} className="space-y-1">
            
            {/* SEZIONE 1: POSA CAVO */}
            <CollapsibleSection 
              title="Posa Cavo" 
              icon={Cable}
              isOpen={openSection === 'posa'}
              onToggle={() => toggleSection('posa')}
              summary={`${calculateTotalMeters()} m totali`}
            >
              <div className="space-y-4">
                {/* Changed to vertical stack */}
                <div className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cavoTubazione" className="text-xs font-semibold text-gray-600">
                      In Tubazione (m)
                    </Label>
                    <Input 
                      id="cavoTubazione"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={formData.cavoTubazione}
                      onChange={(e) => handleInputChange('cavoTubazione', e.target.value)}
                      className="bg-white h-11 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cavoInfascettato" className="text-xs font-semibold text-gray-600">
                      Infascettato (m)
                    </Label>
                    <Input 
                      id="cavoInfascettato"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={formData.cavoInfascettato}
                      onChange={(e) => handleInputChange('cavoInfascettato', e.target.value)}
                      className="bg-white h-11 text-base"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <Label htmlFor="tipologiaCavo" className="text-xs font-semibold text-gray-600">
                    Tipologia Cavo
                  </Label>
                  <select
                    id="tipologiaCavo"
                    value={formData.tipologiaCavo}
                    onChange={(e) => handleInputChange('tipologiaCavo', e.target.value)}
                    className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="CPR">CPR</option>
                    <option value="Microcavo">Microcavo</option>
                    <option value="Multifibra">Multifibra</option>
                  </select>
                </div>
              </div>
            </CollapsibleSection>

            {/* SEZIONE 2: GIUNZIONE */}
            <CollapsibleSection 
              title="Giunzione" 
              icon={Network}
              isOpen={openSection === 'giunzione'}
              onToggle={() => toggleSection('giunzione')}
              summary={formData.posaPte || formData.giunzionePte ? 'Selezionato' : ''}
            >
              <div className="flex flex-col gap-3">
                <label className="flex items-center space-x-3 p-3 border rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-all">
                  <input
                    type="checkbox"
                    checked={formData.posaPte}
                    onChange={(e) => handleInputChange('posaPte', e.target.checked)}
                    className="w-5 h-5 text-[#0062FF] rounded border-gray-300 focus:ring-[#0062FF]"
                  />
                  <span className="text-sm font-medium text-gray-900">Posa PTE</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-all">
                  <input
                    type="checkbox"
                    checked={formData.giunzionePte}
                    onChange={(e) => handleInputChange('giunzionePte', e.target.checked)}
                    className="w-5 h-5 text-[#0062FF] rounded border-gray-300 focus:ring-[#0062FF]"
                  />
                  <span className="text-sm font-medium text-gray-900">Giunzione PTE</span>
                </label>
              </div>
            </CollapsibleSection>

            {/* SEZIONE 3: OPERE CIVILI */}
            <CollapsibleSection 
              title="Opere Civili" 
              icon={Construction}
              isOpen={openSection === 'civili'}
              onToggle={() => toggleSection('civili')}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'posaTubazionePvc', label: 'Posa Tubazione PVC (m)' },
                  { id: 'posaCanalettaVtr', label: 'Posa Canaletta VTR (m)' },
                  { id: 'posaMicrotubo', label: 'Posa Microtubo (m)' },
                  { id: 'scavoAsfalto', label: 'Scavo su Asfalto (m)' },
                  { id: 'scavoTerreno', label: 'Scavo su Terreno (m)' },
                  { id: 'ripristinoPregiato', label: 'Ripristino Pregiato (m)' },
                  { id: 'ricercaPozzetto', label: 'Ricerca Pozzetto (pz)' },
                  { id: 'puliziaPozzetto', label: 'Pulizia Pozzetto (pz)' },
                  { id: 'ripristinoTubazione', label: 'Ripristino Tubazione (m)' },
                ].map((field) => (
                  <div key={field.id} className="space-y-1">
                    <Label htmlFor={field.id} className="text-xs font-semibold text-gray-600 truncate block" title={field.label}>
                      {field.label}
                    </Label>
                    <Input 
                      id={field.id}
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0"
                      value={formData[field.id]}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="bg-white h-10"
                    />
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            {/* SEZIONE 4: NOTE */}
            <CollapsibleSection 
              title="Note" 
              icon={FileText}
              isOpen={openSection === 'note'}
              onToggle={() => toggleSection('note')}
              summary={formData.note ? 'Compilato' : ''}
            >
              <textarea
                value={formData.note}
                onChange={(e) => handleInputChange('note', e.target.value)}
                placeholder="Inserisci eventuali note o osservazioni..."
                className="w-full min-h-[100px] rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </CollapsibleSection>

            {/* SEZIONE 5: FOTO */}
            <CollapsibleSection 
              title="Foto" 
              icon={Camera}
              isOpen={openSection === 'foto'}
              onToggle={() => toggleSection('foto')}
              summary={formData.photos.length > 0 ? `${formData.photos.length} foto` : ''}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="photo-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Camera className="w-8 h-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500 font-medium">Scatta o carica foto</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG supportati</p>
                    </div>
                    <input 
                      id="photo-upload" 
                      type="file" 
                      className="hidden" 
                      accept="image/*" 
                      multiple 
                      onChange={handlePhotoUpload} 
                    />
                  </label>
                </div>

                {formData.photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                        <img 
                          src={URL.createObjectURL(photo)} 
                          alt={`Preview ${index}`} 
                          className="w-full h-full object-cover" 
                        />
                        <button 
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-red-500 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CollapsibleSection>

          </form>
        </div>
        
        <DialogFooter className="p-4 bg-white border-t border-gray-100 flex-shrink-0">
          <div className="flex gap-3 w-full">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="flex-1 h-12 text-base font-medium"
            >
              Annulla
            </Button>
            <Button
              type="submit"
              form="declaration-form"
              className="flex-[2] h-12 text-base font-semibold bg-[#0062FF] hover:bg-[#0052D9] shadow-sm"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Invio...
                </>
              ) : (
                'Salva Dichiarazione'
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeclarationModal;