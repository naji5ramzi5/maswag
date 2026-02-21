export default function Banner() {
  return (
    <div className="bg-primary-light rounded-3xl p-6 flex items-center justify-between relative overflow-hidden h-44">
      <div className="z-10 w-3/5 relative">
        <h2 className="text-xl font-bold text-primary mb-2 leading-tight">
          خصم يصل إلى 50%
        </h2>
        <p className="text-xs text-primary/80 mb-4 font-medium leading-relaxed">
          تسوق المنتجات الطازجة واحصل على عروض حصرية.
        </p>
        <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-green-900/20 hover:bg-green-800 transition-colors">
          تسوق الآن
        </button>
      </div>
      <div className="absolute left-[-40px] bottom-[-30px] w-[65%] h-[140%] pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1606859191214-25806e8e2423?auto=format&fit=crop&q=80&w=600" 
          alt="Vegetables" 
          className="w-full h-full object-cover object-right drop-shadow-2xl mix-blend-multiply"
        />
      </div>
    </div>
  );
}
