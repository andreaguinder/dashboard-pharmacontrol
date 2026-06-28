import { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { dailySalesMock } from '../../../data/salesMock';

export function SalesChart() {
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-xs transition-colors duration-200 w-full overflow-hidden mb-4">

      <div className="mb-6">
        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">Evolución de Facturación</h3>
        <p className="text-xs text-[var(--text-secondary)] mt-0.5">
          Monitoreo de ingresos en los últimos 7 días.
        </p>
      </div>

      <div className="w-full h-64 sm:h-72 md:h-80 relative">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={dailySalesMock}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />

              <XAxis
                dataKey="date"
                stroke="var(--text-secondary)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                dy={10}
              />

              <YAxis
                stroke="var(--text-secondary)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => `$${value / 1000}k`}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: 'var(--text-primary)'
                }}
                formatter={(value: any) => {
                  const numValue = Number(value);
                  return [`$${numValue.toLocaleString('es-AR')}`, 'Ventas'];
                }}
              />

              <Area
                type="monotone"
                dataKey="ventas"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorSales)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full bg-slate-50/50 dark:bg-slate-800/10 animate-pulse rounded-xl" />
        )}
      </div>
    </div>
  );
}