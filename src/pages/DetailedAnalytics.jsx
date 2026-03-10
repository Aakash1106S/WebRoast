import { useMemo, useState, useEffect, useContext } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ArrowUpDown, ExternalLink, Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

// Remove static mock data

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor('path', {
    header: 'Page Path',
    cell: info => (
      <div className="flex items-center gap-2">
        <span className="font-medium text-white">{info.getValue()}</span>
        <a href="#" className="text-gray-500 hover:text-primary transition-colors">
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    ),
  }),
  columnHelper.accessor('views', {
    header: 'Total Views',
    cell: info => (
      <div className="flex items-center gap-3">
        <span className="w-16 text-right whitespace-nowrap">{info.getValue().toLocaleString()}</span>
        <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary" 
            style={{ width: `${(info.getValue() / 45200) * 100}%` }}
          />
        </div>
      </div>
    ),
  }),
  columnHelper.accessor('uniqueVisitors', {
    header: 'Unique Visitors',
    cell: info => info.getValue().toLocaleString(),
  }),
  columnHelper.accessor('bounceRate', {
    header: 'Bounce Rate',
    cell: info => (
      <span className={cn(
        "px-2 py-1 rounded-md text-xs font-medium",
        info.getValue() > 50 ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"
      )}>
        {info.getValue()}%
      </span>
    ),
  }),
  columnHelper.accessor('avgTime', {
    header: 'Avg. Time on Page',
    cell: info => info.getValue(),
  }),
];

export default function DetailedAnalytics() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sorting, setSorting] = useState([{ id: 'views', desc: true }]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/analytics/details');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching details', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchDetails();
  }, [user]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full mt-20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 flex flex-col mt-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white mb-2">Detailed Analytics</h1>
        <p className="text-gray-400">Deep dive into your top performing pages and traffic sources.</p>
      </div>

      <div className="glass rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-black/40 border-b border-white/10">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th 
                      key={header.id} 
                      className="px-6 py-4 font-semibold tracking-wider cursor-pointer hover:text-white transition-colors"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-2">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        <ArrowUpDown className="w-3 h-3 text-gray-600" />
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr 
                  key={row.id} 
                  className="border-b border-white/5 bg-transparent hover:bg-white/5 transition-colors"
                >
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-6 py-4 text-gray-300">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-gray-400">
           <span>Showing 1 to {data.length} of {data.length} entries</span>
           <div className="flex gap-2">
             <button className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-md transition-colors disabled:opacity-50" disabled>Previous</button>
             <button className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-md transition-colors disabled:opacity-50" disabled>Next</button>
           </div>
        </div>
      </div>
    </div>
  );
}
