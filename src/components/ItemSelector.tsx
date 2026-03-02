import React from 'react';
import { ITEMS } from '../constants';
import { ItemType } from '../types';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ItemSelectorProps {
  selectedItem: ItemType;
  onSelect: (item: ItemType) => void;
}

export const ItemSelector: React.FC<ItemSelectorProps> = ({
  selectedItem,
  onSelect,
}) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 px-4 snap-x scrollbar-hide">
      {ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={twMerge(
            clsx(
              'flex-shrink-0 snap-center flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all',
              selectedItem === item.id
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-transparent bg-white shadow-sm hover:bg-gray-50'
            )
          )}
        >
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-sm font-medium text-gray-900">{item.name}</div>
          <div className="text-xs text-gray-500">{item.price} ₽</div>
        </button>
      ))}
    </div>
  );
};
