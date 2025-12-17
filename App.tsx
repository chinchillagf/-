import React, { useState, useEffect } from 'react';
import { InputSlider } from './components/InputSlider';
import { RadarViz } from './components/RadarChart';
import { Product, UserPreference } from './types';
import { generateProducts, getRecommendations } from './services/skincareService';
import { Sparkles, ArrowRight, RefreshCw, Beaker, Activity, Droplets, ArrowUpRight } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [view, setView] = useState<'home' | 'form' | 'results'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [preferences, setPreferences] = useState<UserPreference>({
    ph: 7, // Default to Neutral
    chemical: 5,
    irritation: 2,
    moisture: 5
  });
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  // Initialize Data
  useEffect(() => {
    const data = generateProducts();
    setProducts(data);
  }, []);

  // Handlers
  const handleCalculate = () => {
    const results = getRecommendations(preferences, products);
    setRecommendations(results);
    setView('results');
    window.scrollTo(0, 0);
  };

  const handleReset = () => {
    setView('home');
    setPreferences({ ph: 7, chemical: 5, irritation: 2, moisture: 5 });
  };

  // Render Views
  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 text-center">
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-teal-200 blur-xl opacity-50 rounded-full animate-pulse"></div>
        <div className="relative bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
          <Sparkles className="w-12 h-12 text-teal-600" />
        </div>
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
        DermaMatch <span className="text-teal-600">AI</span>
      </h1>
      <p className="text-slate-600 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
        복잡한 검색 없이, 오직 <span className="font-bold text-slate-800">데이터</span>로 증명된 매칭.<br/>
        코사인 유사도 알고리즘이 당신의 피부가 원하는 최적의 솔루션을 찾아냅니다.
      </p>
      <button 
        onClick={() => setView('form')}
        className="group flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-slate-900 rounded-full hover:bg-teal-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
      >
        분석 시작하기
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
      
      <div className="mt-16 flex gap-8 text-sm text-slate-400 font-medium uppercase tracking-widest">
        <span>200+ Products</span>
        <span>•</span>
        <span>Cosine Similarity</span>
        <span>•</span>
        <span>Smart Matching</span>
      </div>
    </div>
  );

  const renderForm = () => (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">피부 프로필 설정</h2>
          <p className="text-slate-500">당신의 피부가 선호하는 조건을 설정해주세요.</p>
        </div>

        <div className="space-y-6">
          <InputSlider 
            label="pH 밸런스" 
            description="1(산성) - 7(중성) - 14(알칼리성)"
            minLabel="Acidic"
            maxLabel="Alkaline"
            min={1}
            max={14}
            value={preferences.ph}
            onChange={(val) => setPreferences(prev => ({ ...prev, ph: val }))}
          />
          
          <InputSlider 
            label="화학 성분 강도" 
            description="순수 자연 성분 vs 고기능성 활성 성분"
            minLabel="Natural"
            maxLabel="Potent"
            value={preferences.chemical}
            onChange={(val) => setPreferences(prev => ({ ...prev, chemical: val }))}
          />

          <InputSlider 
            label="자극 허용도" 
            description="민감성 피부를 위한 저자극 vs 효과 중심"
            minLabel="Gentle"
            maxLabel="Strong"
            value={preferences.irritation}
            onChange={(val) => setPreferences(prev => ({ ...prev, irritation: val }))}
          />

          <InputSlider 
            label="보습감" 
            description="가볍고 산뜻한 제형 vs 리치하고 깊은 보습"
            minLabel="Light"
            maxLabel="Rich"
            value={preferences.moisture}
            onChange={(val) => setPreferences(prev => ({ ...prev, moisture: val }))}
          />
        </div>

        <div className="sticky bottom-8 mt-12">
          <button 
            onClick={handleCalculate}
            className="w-full bg-slate-900 hover:bg-teal-600 text-white font-bold py-5 rounded-2xl shadow-xl transition-colors flex items-center justify-center text-lg tracking-wide"
          >
            <Sparkles className="mr-2 w-5 h-5" />
            맞춤 화장품 찾기
          </button>
        </div>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6 border-b border-slate-200 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Analysis Results</h2>
            <p className="text-slate-500 font-medium">
              선택하신 선호도와 <span className="text-teal-600 font-bold">코사인 유사도 {((recommendations[0]?.score || 0) * 100).toFixed(1)}%</span> 일치하는 제품입니다.
            </p>
          </div>
          <button 
            onClick={handleReset}
            className="group px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-full hover:border-slate-900 hover:text-slate-900 transition-all flex items-center"
          >
            <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform" />
            조건 재설정
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recommendations.map((product, idx) => {
            const matchScore = ((product.score || 0) * 100).toFixed(1);
            
            return (
              <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-xl hover:border-teal-200 transition-all duration-300 flex flex-col group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                      #{idx + 1} Best Match
                    </span>
                    <h3 className="text-lg font-bold text-teal-600 leading-none">
                      {product.brand}
                    </h3>
                  </div>
                  <div className="bg-slate-900 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-md">
                    {matchScore}%
                  </div>
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-teal-700 transition-colors">
                  {product.name}
                </h2>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-2 h-10">
                  {product.description}
                </p>

                {/* Data Viz Area */}
                <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Activity className="w-24 h-24" />
                  </div>
                  <div className="h-48 w-full relative z-10">
                    <RadarViz productTraits={product.traits} userTraits={preferences} />
                  </div>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-4 gap-2 mb-6">
                  <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">pH</div>
                    <div className="text-sm font-bold text-slate-700">{product.traits.ph}</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">Chem</div>
                    <div className="text-sm font-bold text-slate-700">{product.traits.chemical}</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">Irrit</div>
                    <div className="text-sm font-bold text-slate-700">{product.traits.irritation}</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">Moist</div>
                    <div className="text-sm font-bold text-slate-700">{product.traits.moisture}</div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-lg font-bold text-slate-900">
                    ₩{product.price.toLocaleString()}
                  </span>
                  <button className="text-sm font-semibold text-slate-500 hover:text-teal-600 flex items-center transition-colors">
                    상세 정보 <ArrowUpRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 min-h-screen">
      {view === 'home' && renderHome()}
      {view === 'form' && renderForm()}
      {view === 'results' && renderResults()}
    </div>
  );
};

export default App;