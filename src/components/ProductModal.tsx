import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
      setSelectedSize(null);
      setSelectedColor(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, product]);

  if (!product) return null;

  const images = [...new Set([product.imageUrl, ...(product.imageUrls || [])])].filter(image => !failedImages.includes(image));
  const visibleIndex = Math.min(currentImageIndex, images.length - 1);
  const currentImage = images[visibleIndex];

  const nextImage = () => {
    setCurrentImageIndex((visibleIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((visibleIndex - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 z-[60] backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-title"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-4xl h-[90vh] md:h-[80vh] max-h-[800px] bg-slate-950 z-[70] rounded-xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-blue-200/20"
          >
            <button 
              aria-label="閉じる"
              onClick={onClose}
              className="absolute top-4 right-4 z-[80] w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Gallery */}
            {currentImage && <div className="w-full md:w-1/2 h-1/2 md:h-full relative bg-zinc-900 group">
              {images.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-10 hidden md:flex"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-10 hidden md:flex"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              
              <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-4">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={currentImage}
                    onError={() => setFailedImages(images => [...images, currentImage])}
                    alt={`${product.name} - image ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain"
                  />
                </AnimatePresence>
              </div>

              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {images.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all ${idx === visibleIndex ? 'bg-white w-4 md:w-6' : 'bg-white/40 hover:bg-white/60'}`}
                    />
                  ))}
                </div>
              )}
              {/* Mobile swipe hints or simple arrows since hover isn't great */}
              {images.length > 1 && (
                <div className="absolute inset-y-0 w-full flex justify-between px-2 items-center md:hidden pointer-events-none">
                  <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center pointer-events-auto">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center pointer-events-auto">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>}

            {/* Product Details */}
            <div className={`w-full p-6 md:p-10 flex flex-col overflow-y-auto ${currentImage ? "h-1/2 md:h-full md:w-1/2" : "h-full"}`}>
              <div className="mb-2">
                <span className="text-zinc-500 text-sm font-medium tracking-wider uppercase">{product.series}</span>
              </div>
              <h2 id="product-title" className="font-display font-bold text-2xl md:text-3xl lg:text-4xl mb-4 text-white uppercase tracking-tight">{product.name}</h2>
              <div className="text-xl md:text-2xl font-medium text-white mb-6 border-b border-zinc-800 pb-6 shrink-0">
                ¥{product.price.toLocaleString()}
              </div>
              
              <div className="mb-6">
                <h3 className="text-white font-medium mb-3 uppercase tracking-wide text-sm flex items-center">Description</h3>
                <p className="text-zinc-400 leading-relaxed whitespace-pre-wrap text-sm md:text-base">{product.description}</p>
              </div>

              <div className="mb-6 rounded-lg border border-blue-200/15 bg-blue-200/5 p-4 text-sm leading-relaxed text-slate-300">
                {product.madeToOrder && <p className="mb-3 text-blue-100">受注生産の商品です。サイズはS〜XL、全8色からお選びいただけます。制作・発送時期は個別にご案内します。</p>}
                <p>送料：全国一律330円（1注文あたり）</p>
                <p className="mt-2">近隣での手渡しをご希望の場合は、購入前にInstagramのDMで場所・日時をご相談ください。</p>
              </div>

              <div className="mt-auto pt-6 border-t border-zinc-900">
                {product.isSoldOut ? (
                  <div className="bg-zinc-900 border border-zinc-800 text-zinc-500 font-bold text-center py-4 rounded-lg uppercase tracking-widest shrink-0">
                    売り切れ
                  </div>
                ) : (
                  <>
                    {product.paymentLink ? (
                      <div className="mb-6 text-sm leading-relaxed text-slate-300">
                        <p>{product.madeToOrder ? '対応サイズ' : '掲載時の販売サイズ'}：{product.sizes.filter(size => !product.soldOutSizes?.includes(size)).join(' / ')}</p>
                        {product.colors?.length ? <p className="mt-2">カラー：{product.colors.join(' / ')}</p> : null}
                        <p className="mt-3">サイズ・カラーはSquareの決済画面で選択してください。最新の在庫も決済画面でご確認いただけます。</p>
                      </div>
                    ) : <>
                    {product.colors && product.colors.length > 0 && (
                      <fieldset className="mb-6">
                        <legend className="mb-3 text-sm font-medium tracking-wide text-white">カラー</legend>
                        <div className="flex flex-wrap gap-2">
                          {product.colors.map(color => (
                            <button
                              key={color}
                              type="button"
                              aria-pressed={selectedColor === color}
                              onClick={() => setSelectedColor(color)}
                              className={`min-h-11 rounded border px-3 py-2 text-sm font-medium transition-colors ${selectedColor === color ? 'border-white bg-white text-black' : 'border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'}`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    )}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-white font-medium uppercase tracking-wide text-sm">サイズ</span>
                        {selectedSize && <span className="text-zinc-400 text-sm font-bold">{selectedSize}</span>}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map(size => {
                          const isSizeSoldOut = product.soldOutSizes?.includes(size);
                          return (
                            <button
                              key={size}
                              aria-pressed={selectedSize === size}
                              disabled={isSizeSoldOut}
                              onClick={() => !isSizeSoldOut && setSelectedSize(size)}
                              className={`w-12 h-12 md:w-14 md:h-14 font-bold text-sm border transition-all shrink-0 ${
                                isSizeSoldOut
                                  ? 'bg-zinc-900 text-zinc-600 border-zinc-800 cursor-not-allowed line-through'
                                  : selectedSize === size
                                    ? 'bg-white text-black border-white'
                                    : 'bg-zinc-800 text-white border-zinc-700 hover:bg-zinc-700'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    
                    </>}
                    {product.paymentLink && (
                      <a href={product.paymentLink} className="mb-4 block rounded-lg bg-white px-4 py-3 text-center font-semibold text-black transition-colors hover:bg-blue-200">
                        Squareで購入する
                      </a>
                    )}
                    <p className="mb-3 text-sm text-zinc-300">
                      {product.paymentLink ? '手渡しをご希望の方は、購入前にDMでご相談ください。' : <>DMに商品名と希望サイズ{selectedSize ? `（${selectedSize}）` : ''}{product.colors?.length ? `、カラー${selectedColor ? `（${selectedColor}）` : ''}` : ''}をお送りください。</>}
                    </p>
                    <a href="https://www.instagram.com/mma_zono/" className="block rounded-lg border border-slate-600 px-4 py-3 text-center font-semibold text-slate-200 transition-colors hover:border-blue-200 hover:text-white">
                      手渡し・商品について相談する
                    </a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
