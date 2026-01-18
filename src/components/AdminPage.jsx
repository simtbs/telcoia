import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle, Clock, CameraOff } from 'lucide-react';

const XANO_BASE_URL = "https://x8ki-letl-twmt.n7.xano.io/api:42UxvCSQ";

const AdminPage = () => {
  const [declarations, setDeclarations] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    fetchDeclarations();
  }, []);

  const fetchDeclarations = async () => {
    try {
      const response = await fetch(`${XANO_BASE_URL}/get_admin_logs`);
      const data = await response.json();
      setDeclarations(data);
    } catch (error) {
      toast({ title: "Errore caricamento", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Approvazioni Tecnici</h1>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
          {declarations.length} in attesa
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-bold">Codice Cavo</TableHead>
              <TableHead className="font-bold">Lavorazioni</TableHead>
              <TableHead className="font-bold">Foto Certificata</TableHead>
              <TableHead className="text-center">Stato</TableHead>
              <TableHead className="text-right">Azioni</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {declarations.map((dec) => (
              <TableRow key={dec.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell className="font-bold text-blue-600 uppercase tracking-wider">
                  {dec.cable_code}
                </TableCell>
                
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {dec.items?.map((item, i) => (
                      <div key={i} className="text-[11px] bg-slate-100 px-2 py-1 rounded border border-slate-200">
                        <span className="text-slate-600 font-medium">
                          {item._price_list_items?.item_code || 'Articolo'}
                        </span>
                        <span className="ml-2 font-bold text-blue-700">{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex -space-x-2">
                    {dec.foto && dec.foto.length > 0 ? (
                      dec.foto.map((f, i) => (
                        <img 
                          key={i} 
                          src={f.url} 
                          className="h-10 w-10 rounded-full border-2 border-white object-cover cursor-pointer hover:scale-125 transition-transform"
                          onClick={() => window.open(f.url, '_blank')}
                        />
                      ))
                    ) : (
                      <div className="flex items-center text-slate-300 gap-1 text-[10px] italic">
                        <CameraOff className="w-3 h-3" /> No foto
                      </div>
                    )}
                  </div>
                </TableCell>

                <TableCell className="text-center">
                  <div className="inline-flex p-2 bg-amber-50 text-amber-600 rounded-full border border-amber-100">
                    <Clock className="w-4 h-4 animate-pulse" />
                  </div>
                </TableCell>

                <TableCell className="text-right">
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-9 rounded-lg">
                    <CheckCircle className="w-4 h-4 mr-2" /> Approva
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AdminPage;