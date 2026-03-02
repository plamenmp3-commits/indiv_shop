import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { ItemType, PrintConfig } from '../types';
import { ITEMS } from '../constants';
import { getDesignFilter, getDesignName } from '../utils';

export interface CartItem {
  id: string;
  item: ItemType;
  prints: { front: PrintConfig | null; back: PrintConfig | null };
  canvasDimensions: { width: number; height: number };
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
}

export const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cart, onRemove }) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, cartItem) => {
    const itemDef = ITEMS.find(i => i.id === cartItem.item);
    if (!itemDef) return sum;
    let itemPrice = itemDef.price;
    if (cartItem.prints.front && cartItem.prints.back && itemDef.extraPrintPrice) {
      itemPrice += itemDef.extraPrintPrice;
    }
    return sum + itemPrice;
  }, 0);

  const discount = Math.round(subtotal * 0.15);
  const total = subtotal - discount;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 transition-opacity">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Корзина</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>Ваша корзина пуста</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {cart.map((cartItem) => {
                const itemDef = ITEMS.find(i => i.id === cartItem.item)!;
                const { prints, canvasDimensions } = cartItem;
                const previewSide = prints.front ? 'front' : 'back';
                const print = prints[previewSide];
                const previewBg = previewSide === 'back' && itemDef.imageUrlBack ? itemDef.imageUrlBack : itemDef.imageUrl;

                let itemPrice = itemDef.price;
                let hasExtraPrint = false;
                if (prints.front && prints.back && itemDef.extraPrintPrice) {
                  itemPrice += itemDef.extraPrintPrice;
                  hasExtraPrint = true;
                }

                return (
                  <div key={cartItem.id} className="flex gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    {/* Previews */}
                    <div className="flex gap-2 shrink-0">
                      {/* Front Preview */}
                      {(prints.front || !prints.back) && (
                        <div className="relative w-20 h-28 bg-white rounded-xl overflow-hidden shadow-sm">
                          <img
                            src={itemDef.imageUrl}
                            alt={`${itemDef.name} спереди`}
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                            referrerPolicy="no-referrer"
                          />
                          {prints.front && (
                            <div
                              className="absolute"
                              style={{
                                left: `${(prints.front.x / canvasDimensions.width) * 100}%`,
                                top: `${(prints.front.y / canvasDimensions.height) * 100}%`,
                                width: `${(prints.front.width / canvasDimensions.width) * 100}%`,
                                height: `${(prints.front.height / canvasDimensions.height) * 100}%`,
                                transform: `rotate(${prints.front.rotation}deg)`,
                                transformOrigin: 'top left'
                              }}
                            >
                              <img 
                                src={prints.front.url} 
                                alt="print front" 
                                className="w-full h-full object-contain" 
                                style={{ filter: getDesignFilter(prints.front.designStyle) }}
                              />
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Back Preview */}
                      {prints.back && itemDef.imageUrlBack && (
                        <div className="relative w-20 h-28 bg-white rounded-xl overflow-hidden shadow-sm">
                          <img
                            src={itemDef.imageUrlBack}
                            alt={`${itemDef.name} сзади`}
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                            referrerPolicy="no-referrer"
                          />
                          <div
                            className="absolute"
                            style={{
                              left: `${(prints.back.x / canvasDimensions.width) * 100}%`,
                              top: `${(prints.back.y / canvasDimensions.height) * 100}%`,
                              width: `${(prints.back.width / canvasDimensions.width) * 100}%`,
                              height: `${(prints.back.height / canvasDimensions.height) * 100}%`,
                              transform: `rotate(${prints.back.rotation}deg)`,
                              transformOrigin: 'top left'
                            }}
                          >
                            <img 
                              src={prints.back.url} 
                              alt="print back" 
                              className="w-full h-full object-contain"
                              style={{ filter: getDesignFilter(prints.back.designStyle) }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-bold text-gray-900">{itemDef.name}</h3>
                        <p className="text-sm text-gray-500">
                          {hasExtraPrint ? 'Принт с двух сторон' : 'С индивидуальным принтом'}
                        </p>
                        {prints.front?.designStyle && (
                          <p className="text-xs text-indigo-600 mt-1">
                            Стиль (спереди): {getDesignName(prints.front.designStyle)}
                          </p>
                        )}
                        {prints.back?.designStyle && (
                          <p className="text-xs text-indigo-600 mt-0.5">
                            Стиль (сзади): {getDesignName(prints.back.designStyle)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-indigo-600">{itemPrice} ₽</span>
                        <button
                          onClick={() => onRemove(cartItem.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 font-medium">Сумма:</span>
              <span className="text-lg font-medium text-gray-900">{subtotal} ₽</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-green-600 font-medium">Скидка постоянного покупателя 15%:</span>
              <span className="text-lg font-bold text-green-600">-{discount} ₽</span>
            </div>
            <div className="flex items-center justify-between mb-6 pt-4 border-t border-gray-200">
              <span className="text-gray-900 font-bold text-lg">Итого:</span>
              <span className="text-3xl font-bold text-gray-900">{total} ₽</span>
            </div>
            <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-[0.98]">
              Оформить заказ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
