const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEM_ELEMENTS = {
  '甲': 'wood', '乙': 'wood',
  '丙': 'fire', '丁': 'fire',
  '戊': 'earth', '己': 'earth',
  '庚': 'metal', '辛': 'metal',
  '壬': 'water', '癸': 'water'
};

function calculateDayStem(year, month, day) {
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate - baseDate) / (1000 * 60 * 60 * 24));
  const stemIndex = (diffDays + 10) % 10;
  return HEAVENLY_STEMS[stemIndex];
}

function getNeededElement(element) {
  const elementCycle = { wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood' };
  return elementCycle[element];
}

function calculateDestinyCity(birthday, cityDatabase) {
  try {
    const db = cityDatabase || CITY_DATABASE;
    const [year, month, day] = birthday.split('-').map(Number);
    const dayStem = calculateDayStem(year, month, day);
    const birthElement = STEM_ELEMENTS[dayStem];
    const neededElement = getNeededElement(birthElement);
    
    const cities = db[neededElement];
    if (!cities || cities.length === 0) {
      return { cityName: '未知', cityImage: '', quote: '暂无数据', birthElement, neededElement };
    }
    
    const seedValue = year * 10000 + month * 100 + day;
    const cityIndex = seedValue % cities.length;
    const city = cities[cityIndex];
    
    const quoteIndex = (seedValue * 7) % city.quotes.length;
    
    return {
      cityName: city.name,
      cityImage: city.image,
      quote: city.quotes[quoteIndex],
      birthElement: birthElement,
      neededElement: neededElement
    };
  } catch (error) {
    console.error('Calculate error:', error);
    return { cityName: '未知', cityImage: '', quote: '计算出错', birthElement: 'wood', neededElement: 'fire' };
  }
}
