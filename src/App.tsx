import React, { useState, useRef, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { ItemSelector } from './components/ItemSelector';
import { CanvasEditor } from './components/CanvasEditor';
import { CartModal, CartItem } from './components/CartModal';
import { MenuModal } from './components/MenuModal';
import { UploadModal } from './components/UploadModal';
import { ITEMS } from './constants';
import { ItemType, PrintConfig } from './types';
import { Upload, Trash2, Check, Info, ShoppingCart, Plus, ChevronDown, ChevronUp } from 'lucide-react';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<ItemType>('tshirt');
  const [prints, setPrints] = useState<{front: PrintConfig | null, back: PrintConfig | null}>({front: null, back: null});
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isItemSelectorOpen, setIsItemSelectorOpen] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const activeItem = ITEMS.find((i) => i.id === selectedItem)!;
  const currentPrint = prints[side];
  const currentBgImage = side === 'back' && activeItem.imageUrlBack ? activeItem.imageUrlBack : activeItem.imageUrl;

  let currentPrice = activeItem.price;
  if (prints.front && prints.back && activeItem.extraPrintPrice) {
    currentPrice += activeItem.extraPrintPrice;
  }

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleFile = (file: File, designStyle?: string) => {
    const url = URL.createObjectURL(file);
    setPrints(prev => ({
      ...prev,
      [side]: {
        id: Math.random().toString(36).substr(2, 9),
        url,
        x: dimensions.width / 2 - 50,
        y: dimensions.height / 2 - 50,
        width: 100,
        height: 100,
        rotation: 0,
        designStyle,
      }
    }));
  };

  const handleRemovePrint = () => {
    setPrints(prev => ({ ...prev, [side]: null }));
  };

  const handleAddToCart = () => {
    if (prints.front || prints.back) {
      setCart([
        ...cart,
        {
          id: Math.random().toString(36).substr(2, 9),
          item: selectedItem,
          prints,
          canvasDimensions: dimensions,
        },
      ]);
      setPrints({front: null, back: null});
      setSide('front');
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleItemSelect = (item: ItemType) => {
    setSelectedItem(item);
    setPrints({front: null, back: null});
    setSide('front');
    setIsItemSelectorOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden">
      <TopBar 
        cartCount={cart.length} 
        onCartClick={() => setIsCartOpen(true)} 
        onMenuClick={() => setIsMenuOpen(true)} 
      />

      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Editor Area */}
        <div className="relative flex-1 bg-gray-200 min-h-[400px] flex items-center justify-center overflow-hidden">
          <div
            ref={containerRef}
            className="relative w-full h-full max-w-sm mx-auto aspect-[3/4] bg-white shadow-inner"
          >
            {/* Background Item Image */}
            <img
              src={currentBgImage}
              alt={activeItem.name}
              className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none"
              referrerPolicy="no-referrer"
            />

            {/* Canvas Overlay */}
            {dimensions.width > 0 && (
              <CanvasEditor
                print={currentPrint}
                onPrintChange={(p) => setPrints(prev => ({ ...prev, [side]: p }))}
                width={dimensions.width}
                height={dimensions.height}
              />
            )}
          </div>
        </div>

        {/* Controls Area */}
        <div className="bg-white rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] -mt-6 relative z-20 pb-8">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-5"></div>

          <div className="px-6 mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {activeItem.name}
              </h2>
              <p className="text-gray-500 font-medium">{currentPrice} ₽</p>
            </div>
            <div className="flex items-center gap-3">
              {activeItem.imageUrlBack && (
                <label className="flex items-center gap-2 cursor-pointer bg-gray-100 px-3 py-2 rounded-xl hover:bg-gray-200 transition-colors">
                  <input
                    type="checkbox"
                    checked={side === 'back'}
                    onChange={(e) => setSide(e.target.checked ? 'back' : 'front')}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-700">Спина</span>
                </label>
              )}
              <button 
                onClick={() => setIsUploadOpen(true)}
                className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-colors shadow-md shrink-0"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="mb-6">
            <div 
              className="flex items-center justify-between px-6 mb-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setIsItemSelectorOpen(!isItemSelectorOpen)}
            >
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Выберите вещь
              </h3>
              <button className="text-gray-500">
                {isItemSelectorOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
            
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isItemSelectorOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <ItemSelector
                selectedItem={selectedItem}
                onSelect={handleItemSelect}
              />
            </div>
          </div>

          <div className="px-6 flex flex-col gap-4">
            {!currentPrint ? (
              <button
                onClick={() => setIsUploadOpen(true)}
                className="w-full py-4 border-2 border-dashed border-indigo-300 rounded-2xl bg-indigo-50 text-indigo-600 font-medium flex flex-col items-center justify-center gap-2 hover:bg-indigo-100 transition-colors"
              >
                <Upload className="w-6 h-6" />
                <span>Загрузить изображение</span>
              </button>
            ) : (
              <>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-1">
                  Ваш принт {side === 'back' ? '(Спина)' : '(Спереди)'}
                </h3>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center">
                      <img
                        src={currentPrint.url}
                        alt="Uploaded print"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Принт загружен
                      </p>
                      <p className="text-xs text-gray-500">
                        Нажмите на него, чтобы изменить
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleRemovePrint}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}

            <button
              disabled={!prints.front && !prints.back}
              onClick={handleAddToCart}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:shadow-none hover:bg-indigo-700 transition-all active:scale-[0.98]"
            >
              <Check className="w-6 h-6" />
              Оформить заказ
            </button>

            {cart.length > 0 && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full py-4 bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all active:scale-[0.98]"
              >
                <ShoppingCart className="w-6 h-6" />
                Корзина ({cart.length})
              </button>
            )}
          </div>
        </div>
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
      />
      <MenuModal isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onUpload={handleFile} />
    </div>
  );
}
