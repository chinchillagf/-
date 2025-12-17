import { Product, ProductTraits, UserPreference } from '../types';

// Real Product Database (Estimated Traits)
const REAL_PRODUCTS_DB = [
  {
    brand: "COSRX",
    name: "약산성 굿모닝 젤 클렌저",
    price: 12900,
    traits: { ph: 5, chemical: 3, irritation: 2, moisture: 4 },
    description: "피부 천연 막을 보호하면서 노폐물만 순하게 닦아내는 저자극 약산성 클렌저"
  },
  {
    brand: "The Ordinary",
    name: "나이아신아마이드 10% + 징크 1%",
    price: 11000,
    traits: { ph: 6, chemical: 8, irritation: 4, moisture: 5 },
    description: "피부 톤을 맑게 하고 피지 활동을 조절해주는 고강도 비타민 미네랄 포뮬라"
  },
  {
    brand: "Laneige",
    name: "워터 슬리핑 마스크 EX",
    price: 34000,
    traits: { ph: 7, chemical: 5, irritation: 2, moisture: 9 },
    description: "자는 동안 피부 컨디션을 회복시키고 수분을 충전해주는 슬리핑 마스크"
  },
  {
    brand: "Dr.Jart+",
    name: "시카페어 크림",
    price: 48000,
    traits: { ph: 7, chemical: 4, irritation: 1, moisture: 8 },
    description: "민감해진 피부를 진정시키고 손상된 피부 장벽을 개선하는 고농축 병풀 크림"
  },
  {
    brand: "Innisfree",
    name: "그린티 씨드 세럼",
    price: 27000,
    traits: { ph: 6, chemical: 3, irritation: 2, moisture: 7 },
    description: "생녹차수와 녹차 씨드 오일이 피부 속부터 수분을 채워주는 수분 영양 세럼"
  },
  {
    brand: "Kiehl's",
    name: "울트라 훼이셜 크림",
    price: 44000,
    traits: { ph: 7, chemical: 4, irritation: 3, moisture: 9 },
    description: "빙하 당단백질 추출물을 함유하여 24시간 보습 효과를 제공하는 국민 수분크림"
  },
  {
    brand: "Aesop",
    name: "파슬리 씨드 안티 옥시던트 세럼",
    price: 89000,
    traits: { ph: 6, chemical: 5, irritation: 3, moisture: 6 },
    description: "항산화 성분이 풍부하여 피부를 보호하고 수분을 공급하는 데일리 세럼"
  },
  {
    brand: "La Roche-Posay",
    name: "시카플라스트 밤 B5",
    price: 32000,
    traits: { ph: 7, chemical: 6, irritation: 1, moisture: 8 },
    description: "손상된 피부 장벽을 강화하고 진정시키는 판테놀 함유 시카 밤"
  },
  {
    brand: "SkinCeuticals",
    name: "C E 페룰릭",
    price: 198000,
    traits: { ph: 3, chemical: 9, irritation: 7, moisture: 4 },
    description: "비타민 C, E와 페룰릭 애씨드가 결합된 고효능 항산화 앰플"
  },
  {
    brand: "Etude House",
    name: "순정 약산성 5.5 진정 토너",
    price: 15000,
    traits: { ph: 5, chemical: 2, irritation: 1, moisture: 5 },
    description: "외부 자극으로 달아오른 피부를 진정시키는 저자극 약산성 토너"
  },
  {
    brand: "Bioderma",
    name: "센시비오 H2O",
    price: 25000,
    traits: { ph: 5, chemical: 3, irritation: 1, moisture: 3 },
    description: "민감성 피부를 위한 저자극 미셀라 클렌징 워터"
  },
  {
    brand: "Missha",
    name: "타임 레볼루션 나이트 리페어 앰플 5X",
    price: 42000,
    traits: { ph: 6, chemical: 7, irritation: 3, moisture: 8 },
    description: "극한 발효를 거친 10가지 유산균 성분이 피부 컨디션을 개선하는 안티에이징 앰플"
  },
  {
    brand: "Estee Lauder",
    name: "어드밴스드 나이트 리페어 (갈색병)",
    price: 157000,
    traits: { ph: 6, chemical: 7, irritation: 3, moisture: 7 },
    description: "강력한 리페어 테크놀로지로 밤 사이 피부 개선을 돕는 안티에이징 세럼"
  },
  {
    brand: "Physiogel",
    name: "데일리 모이스쳐 테라피 페이셜 크림",
    price: 28000,
    traits: { ph: 6, chemical: 2, irritation: 1, moisture: 9 },
    description: "피부와 유사한 성분으로 피부 장벽을 강화하는 고보습 크림"
  },
  {
    brand: "Round Lab",
    name: "1025 독도 토너",
    price: 13500,
    traits: { ph: 6, chemical: 2, irritation: 1, moisture: 6 },
    description: "울릉도 해양 심층수의 미네랄 성분이 수분을 채워주는 각질 케어 토너"
  },
  {
    brand: "Torriden",
    name: "다이브인 저분자 히알루론산 세럼",
    price: 22000,
    traits: { ph: 6, chemical: 3, irritation: 1, moisture: 9 },
    description: "5D 복합 히알루론산이 피부 속 깊이 수분을 충전하는 속보습 세럼"
  },
  {
    brand: "Anua",
    name: "어성초 77 진정 토너",
    price: 25000,
    traits: { ph: 5, chemical: 2, irritation: 2, moisture: 5 },
    description: "어성초 추출물 77% 함유로 트러블 및 민감 피부 진정에 탁월한 토너"
  },
  {
    brand: "Goodal",
    name: "청귤 비타C 잡티 케어 세럼",
    price: 24000,
    traits: { ph: 5, chemical: 6, irritation: 4, moisture: 6 },
    description: "청귤 추출물 70% 함유로 잡티와 기미를 케어하는 비타민 세럼"
  },
  {
    brand: "Avene",
    name: "오 떼르말 미스트",
    price: 17000,
    traits: { ph: 7, chemical: 0, irritation: 0, moisture: 5 },
    description: "아벤느 온천수 100%로 민감해진 피부를 즉각적으로 진정시키는 미스트"
  },
  {
    brand: "Sulwhasoo",
    name: "윤조 에센스",
    price: 140000,
    traits: { ph: 6, chemical: 5, irritation: 2, moisture: 8 },
    description: "세안 후 첫 단계에 사용하여 피부 균형을 맞춰주는 한방 부스팅 에센스"
  },
  {
    brand: "Paula's Choice",
    name: "스킨 퍼펙팅 바하 리퀴드 각질제거제",
    price: 29000,
    traits: { ph: 3, chemical: 9, irritation: 6, moisture: 3 },
    description: "BHA 성분이 모공 속 피지와 블랙헤드를 녹여내는 액체형 각질제거제"
  },
  {
    brand: "Neutrogena",
    name: "딥 클린 포밍 클렌저",
    price: 8900,
    traits: { ph: 8, chemical: 7, irritation: 6, moisture: 2 },
    description: "풍성한 거품으로 모공 속 노폐물까지 딥 클렌징해주는 폼 클렌저"
  },
  {
    brand: "Manyo",
    name: "퓨어 클렌징 오일",
    price: 29000,
    traits: { ph: 6, chemical: 3, irritation: 2, moisture: 8 },
    description: "식물성 오일 성분이 메이크업과 블랙헤드를 순하게 녹여내는 클렌징 오일"
  },
  {
    brand: "Hanyul",
    name: "어린쑥 수분진정 크림",
    price: 38000,
    traits: { ph: 6, chemical: 2, irritation: 1, moisture: 7 },
    description: "어린쑥의 맑은 기운으로 지친 피부를 정화하고 수분을 전하는 진정 크림"
  },
  {
    brand: "CNP",
    name: "프로폴리스 에너지 앰플",
    price: 25000,
    traits: { ph: 6, chemical: 4, irritation: 2, moisture: 8 },
    description: "프로폴리스 성분이 피부에 활력과 윤기를 부여하는 영양 앰플"
  },
  {
    brand: "Illiyoon",
    name: "세라마이드 아토 집중 크림",
    price: 19900,
    traits: { ph: 6, chemical: 2, irritation: 0, moisture: 10 },
    description: "세라마이드 알갱이가 피부 깊숙이 흡수되어 건조로 인한 가려움을 완화하는 고보습 크림"
  },
  {
    brand: "The Face Shop",
    name: "미감수 브라이트닝 클렌징 폼",
    price: 9000,
    traits: { ph: 9, chemical: 6, irritation: 5, moisture: 3 },
    description: "쌀뜨물 성분이 함유되어 피부를 환하고 촉촉하게 가꿔주는 클렌징 폼"
  },
  {
    brand: "I'm From",
    name: "허니 마스크",
    price: 38000,
    traits: { ph: 6, chemical: 1, irritation: 1, moisture: 9 },
    description: "지리산 자연 벌꿀 38.7%를 담아 피부에 깊은 영양과 보습을 주는 워시오프 마스크"
  },
  {
    brand: "Mediheal",
    name: "티트리 케어솔루션 에센셜 마스크",
    price: 2000,
    traits: { ph: 6, chemical: 3, irritation: 2, moisture: 6 },
    description: "티트리잎 오일이 번들거리는 피부와 넓어진 모공을 진정시키는 마스크팩"
  },
  {
    brand: "Clinique",
    name: "드라마티컬리 디퍼런트 모이스춰라이징 로션 (노란 로션)",
    price: 52000,
    traits: { ph: 7, chemical: 5, irritation: 3, moisture: 7 },
    description: "피부 보호막을 강화하고 유수분 밸런스를 맞춰주는 베스트셀러 로션"
  }
];

// Generate 200 Products based on Real DB
export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const dbSize = REAL_PRODUCTS_DB.length;
  
  for (let i = 0; i < 200; i++) {
    const baseProduct = REAL_PRODUCTS_DB[i % dbSize];
    
    let traits = { ...baseProduct.traits };
    let price = baseProduct.price;

    if (i >= dbSize) {
      // Add slight noise for "similar" products beyond the unique DB list
      const fluctuation = (Math.random() - 0.5) * 2; // -1 to 1
      traits.moisture = Math.max(0, Math.min(10, Math.round(traits.moisture + fluctuation)));
      price = Math.round(price * (1 + (fluctuation * 0.05))); // +/- 5% price
    }

    products.push({
      id: `prod-${i}`,
      brand: baseProduct.brand,
      name: baseProduct.name, // Use real name
      price: price,
      description: baseProduct.description,
      traits: traits
    });
  }
  return products;
};

// Cosine Similarity Algorithm
export const calculateCosineSimilarity = (vecA: number[], vecB: number[]): number => {
  if (vecA.length !== vecB.length) return 0;

  const dotProduct = vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));

  if (magnitudeA === 0 || magnitudeB === 0) return 0;

  return dotProduct / (magnitudeA * magnitudeB);
};

export const getRecommendations = (userPref: UserPreference, allProducts: Product[]): Product[] => {
  const userVector = [userPref.ph, userPref.chemical, userPref.irritation, userPref.moisture];

  const scoredProducts = allProducts.map(product => {
    const productVector = [product.traits.ph, product.traits.chemical, product.traits.irritation, product.traits.moisture];
    const similarity = calculateCosineSimilarity(userVector, productVector);
    return { ...product, score: similarity };
  });

  // Sort by score descending and take top 20
  return scoredProducts.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 20);
};