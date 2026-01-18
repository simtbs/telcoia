import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, CheckCircle, Clock, ArrowUpRight, Hammer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const OperatorPage = () => {
  // Mock data for the dashboard
  const stats = {
    monthlyTotal: 4850, // meters
    monthlyTarget: 6000,
    workingDays: 14,
    totalWorkingDays: 22,
    completedJobs: 8,
    pendingJobs: 3
  };

  const recentActivities = [
    { id: 1, code: 'CAB-2024-003', action: 'Dichiarazione completata', date: 'Oggi, 10:30', status: 'success' },
    { id: 2, code: 'CAB-2024-001', action: 'Iniziata lavorazione', date: 'Ieri, 14:15', status: 'info' },
    { id: 3, code: 'CAB-2024-004', action: 'Assegnato nuovo cantiere', date: '12 Gen, 09:00', status: 'warning' },
  ];

  const progressPercentage = Math.min(Math.round((stats.monthlyTotal / stats.monthlyTarget) * 100), 100);

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Operatore</h2>
        <p className="text-sm text-gray-500">Benvenuto, ecco il riepilogo delle tue attività mensili.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-gray-100 shadow-sm overflow-hidden relative">
            <div className="absolute right-0 top-0 p-3 opacity-5">
              <TrendingUp className="w-24 h-24" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Produzione Mensile
              </CardTitle>
              <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-[#0062FF]">
                <TrendingUp className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.monthlyTotal} m</div>
              <p className="text-xs text-gray-500 mt-1">
                +12% rispetto al mese scorso
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-gray-100 shadow-sm overflow-hidden relative">
             <div className="absolute right-0 top-0 p-3 opacity-5">
              <Calendar className="w-24 h-24" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Giorni Lavorati
              </CardTitle>
              <div className="h-8 w-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                <Calendar className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.workingDays}<span className="text-base font-normal text-gray-400">/{stats.totalWorkingDays}</span></div>
              <p className="text-xs text-gray-500 mt-1">
                Mese in corso
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-gray-100 shadow-sm overflow-hidden relative">
             <div className="absolute right-0 top-0 p-3 opacity-5">
              <CheckCircle className="w-24 h-24" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Completamento
              </CardTitle>
              <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                <CheckCircle className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.completedJobs}</div>
              <p className="text-xs text-gray-500 mt-1">
                {stats.pendingJobs} cantieri in attesa
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Progress Target Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Obiettivo Mensile</h3>
            <p className="text-sm text-gray-500">Produzione cavi in metri</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-[#0062FF]">{progressPercentage}%</span>
          </div>
        </div>
        
        {/* Custom Progress Bar */}
        <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-[#0062FF] rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
             <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </motion.div>
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-gray-500 font-medium">
          <span>0m</span>
          <span>Target: {stats.monthlyTarget}m</span>
        </div>
      </motion.div>

      {/* Recent Activities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Attività Recenti</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow cursor-default">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activity.status === 'success' ? 'bg-green-50 text-green-600' :
                activity.status === 'info' ? 'bg-blue-50 text-blue-600' :
                'bg-yellow-50 text-yellow-600'
              }`}>
                {activity.status === 'success' ? <CheckCircle className="w-5 h-5" /> :
                 activity.status === 'info' ? <Hammer className="w-5 h-5" /> :
                 <Clock className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-gray-900 text-sm truncate">{activity.code}</h4>
                  <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">{activity.date}</span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{activity.action}</p>
                <div className="flex items-center gap-1 mt-2 text-xs font-medium text-[#0062FF] cursor-pointer hover:underline">
                  Vedi dettagli <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default OperatorPage;