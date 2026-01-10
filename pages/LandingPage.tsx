<div className="bg-white min-h-screen">
  {/* Hero Section */}
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#f8f8f8]">
    <div className="absolute inset-0 z-0">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-purple-200/30 rounded-full blur-[150px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-orange-100/40 rounded-full blur-[150px]"></div>
    </div>

    <div className="container mx-auto px-6 relative z-10 text-center mt-20">
      <span className="inline-block py-1 px-3 rounded-full bg-white border border-gray-200 text-xs font-bold tracking-widest uppercase text-gray-500 mb-6 shadow-sm">
        New Arrival
      </span>
      <h1 className="text-5xl md:text-8xl font-serif font-bold text-gray-900 mb-6 tracking-tight leading-none">
        Kemar <span className="text-gray-400 italic">Zenith</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
        Engineered for the impossible. Experience the fusion of art and architecture in our most powerful machine yet.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/shop" className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:scale-105 transition-transform shadow-lg shadow-black/20">
          Shop Collection
        </Link>
        <Link to="/blog" className="bg-white text-black border border-gray-200 px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-gray-50 transition-colors">
          Read the Review
        </Link>
      </div>

      <div className="mt-16 md:mt-24 relative max-w-4xl mx-auto">
        <div className="relative z-10 transform hover:scale-[1.02] transition-transform duration-700">
          <img
            src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1200&auto=format&fit=crop"
            alt="Hero Laptop"
            className="w-full h-auto drop-shadow-2xl rounded-2xl"
          />

          {/* Floating UI Elements for 'Tech' feel */}
          <div className="absolute -right-12 top-1/4 bg-white/80 backdrop-blur p-4 rounded-2xl shadow-xl border border-white hidden md:block animate-bounce" style={{ animationDuration: '3s' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">M3</div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Processor</p>
                <p className="text-sm font-bold">Unleashed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Product Showcase Section (Replacing old sections) */}
  <section className="py-32 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Latest Drops</h2>
          <p className="text-gray-500 max-w-md text-lg">Meticulously crafted for the modern professional. Choose your weapon.</p>
        </div>
        <Link to="/shop" className="text-black font-bold border-b-2 border-black pb-1 hover:text-orange-600 hover:border-orange-600 transition-colors self-start md:self-auto">
          View All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </section>
</div>
