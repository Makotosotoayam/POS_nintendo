import { useState, useMemo } from 'react';
import { 
  ShoppingCart, 
  Gamepad2, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard,
  Tag,
  Monitor,
  Headphones,
  CheckCircle2
} from 'lucide-react';
import { products, Product, Category } from './data';
import { cn } from './utils/cn';

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxRate = 0.0825; // 8.25% tax
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutComplete(true);
    setTimeout(() => {
      setCheckoutComplete(false);
      setCart([]);
    }, 3000);
  };

  const categories = [
    { name: 'All', icon: <Gamepad2 className="w-5 h-5" /> },
    { name: 'Consoles', icon: <Monitor className="w-5 h-5" /> },
    { name: 'Games', icon: <Tag className="w-5 h-5" /> },
    { name: 'Accessories', icon: <Headphones className="w-5 h-5" /> },
  ] as const;

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* Main Content (Products) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-slate-200">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 p-2 rounded-xl text-white">
              <Gamepad2 className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">Nintendo Eshop</h1>
              <p className="text-sm text-slate-500 font-medium">All Nintendo Digital Products</p>
            </div>
          </div>

          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Search products or SKU..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-transparent rounded-xl focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all outline-none text-slate-700"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        {/* Categories */}
        <div className="px-6 py-4 flex gap-3 overflow-x-auto shrink-0 bg-slate-50 border-b border-slate-200 shadow-sm z-10">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name as Category | 'All')}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 border",
                activeCategory === cat.name
                  ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-red-300 hover:bg-red-50"
              )}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {filteredProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <Gamepad2 className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg font-medium">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden cursor-pointer hover:shadow-xl hover:border-red-200 transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="aspect-square bg-white p-4 relative flex items-center justify-center border-b border-slate-50">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                      draggable={false}
                    />
                    <div className="absolute top-3 right-3 bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-md font-mono font-medium">
                      {product.sku}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-800 line-clamp-2 leading-snug">{product.name}</h3>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-1">{product.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <span className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</span>
                      <button className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-[420px] bg-white flex flex-col h-full shadow-2xl z-20 shrink-0">
        <div className="h-20 border-b border-slate-100 flex items-center justify-between px-6 shrink-0 bg-white">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-slate-800" />
            <h2 className="text-xl font-bold text-slate-800">Current Order</h2>
          </div>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
            {cart.reduce((acc, item) => acc + item.quantity, 0)} Items
          </span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <ShoppingCart className="w-16 h-16 mb-4 opacity-30" />
              <p className="font-medium">Cart is empty</p>
              <p className="text-sm mt-1 text-slate-400">Add products to start an order</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex gap-3 group">
                <div className="w-20 h-20 bg-slate-50 rounded-lg p-2 border border-slate-100 shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-semibold text-slate-800 text-sm leading-tight line-clamp-2">{item.name}</h4>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                    
                    <div className="flex items-center gap-3 bg-slate-100 rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-slate-600 shadow-sm hover:text-red-600 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-sm min-w-[1.25rem] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-slate-600 shadow-sm hover:text-green-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white border-t border-slate-200 p-6 shrink-0 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-10">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Subtotal</span>
              <span className="text-slate-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Tax (8.25%)</span>
              <span className="text-slate-800">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-3">
              <span className="text-lg font-bold text-slate-800">Total</span>
              <span className="text-3xl font-black text-red-600">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || checkoutComplete}
            className={cn(
              "w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all duration-300 transform",
              cart.length === 0
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : checkoutComplete
                  ? "bg-green-500 text-white shadow-lg shadow-green-200"
                  : "bg-red-600 text-white shadow-lg shadow-red-200 hover:bg-red-700 hover:-translate-y-1 active:translate-y-0"
            )}
          >
            {checkoutComplete ? (
              <>
                <CheckCircle2 className="w-6 h-6" />
                Payment Successful
              </>
            ) : (
              <>
                <CreditCard className="w-6 h-6" />
                Pay ${total.toFixed(2)}
              </>
            )}
          </button>
        </div>
      </div>
      
    </div>
  );
}
