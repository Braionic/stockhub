import { PackageSearch } from 'lucide-react'
import React from 'react'

interface EmptyStateProps {
  resetProductFilter: () => void;
}
const EmptyState = ({ resetProductFilter }: EmptyStateProps) => {
  return (
    <div className="mt-6 flex items-center justify-center flex-col gap-3 border-1 border-dashed px-4 border-gray-300 rounded-xl py-12">
      <div className='size-16 rounded-full bg-gray-300 flex items-center justify-center'>
        <PackageSearch className='size-8' color='black' />
      </div>
      <h2 className="text-xl font-medium">No products found</h2>
      <p className="text-sm text-gray-500 max-w-sm">
        Try a different search term or adjust your stock filter
      </p>
      <button
        onClick={resetProductFilter}
        className="bg-green-600 hover:bg-green-700 p-2 rounded-sm text-white text-sm focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
      >
        Clear filters
      </button>
    </div>
  );
};

export default EmptyState