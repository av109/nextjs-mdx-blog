import data from './downloads.json'

export function Table() {
  return (
    <div className="relative my-12 lg:-mx-20 overflow-x-auto">
      <table className="w-full max-w-4xl mx-auto border-collapse border border-neutral-300 dark:border-neutral-700">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-900">
            <th className="border border-neutral-300 dark:border-neutral-700 px-3 sm:px-6 py-3 text-left font-semibold text-sm sm:text-base">
              Week
            </th>
            <th className="border border-neutral-300 dark:border-neutral-700 px-3 sm:px-6 py-3 text-left font-semibold text-sm sm:text-base">
              Sample downloads · ai
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => <tr key={row.date} className="hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"><td className="border border-neutral-300 dark:border-neutral-700 px-3 sm:px-6 py-3 text-sm sm:text-base">{row.date}</td><td className="border border-neutral-300 dark:border-neutral-700 px-3 sm:px-6 py-3 text-sm sm:text-base">{row.ai.toLocaleString('en-US')}</td></tr>)}
        </tbody>
      </table>
      <p className="text-center mt-4 px-4 font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">
        The table uses the same weekly sample as the chart.
      </p>
    </div>
  );
}
