import { OwnedGarment, Product } from './types';
export const products: Product[] = [
  { id:'arcteryx-cold-wx', brand:'Arc’teryx LEAF', model:'Cold WX Hoody', color:'Ranger Green' },
  { id:'polo-field-jacket', brand:'Polo Ralph Lauren', model:'성조기 필드 재킷' },
  { id:'lvc-47501', brand:'LVC', model:'47501', wash:'소킹 및 세탁 후' },
  { id:'lvc-55501', brand:'LVC', model:'55501 Black Jack', color:'Black' },
  { id:'fullcount-1101', brand:'Fullcount', model:'1101' },
  { id:'orslow-fatigue', brand:'orSlow', model:'Fatigue Pants Standard' },
  { id:'rrl-chino', brand:'RRL', model:'헤링본 치노' },
  { id:'another-santiago-slacks', brand:'Another Office', model:'Santiago Slacks' },
  { id:'another-santiago-chino', brand:'Another Office', model:'Santiago Chino' },
  { id:'homme-plisse', brand:'Homme Plissé Issey Miyake', model:'Pleated Trousers', color:'Black' },
  { id:'paraboot-chambord', brand:'Paraboot', model:'Chambord', color:'Black' },
  { id:'red-wing-8111', brand:'Red Wing', model:'Iron Ranger 8111' },
  { id:'converse-chuck70', brand:'Converse', model:'Chuck 70' }
];
export const initialOwned: OwnedGarment[] = [
  { id:'own-arcteryx', productId:'arcteryx-cold-wx', category:'아우터', feedback:{} },
  { id:'own-polo', productId:'polo-field-jacket', category:'아우터', feedback:{} },
  { id:'own-lvc47501', productId:'lvc-47501', category:'하의', size:'W34', feedback:{ areas:{ 허벅지:'타이트' }, note:'소킹 및 세탁 후 허벅지가 타이트해짐', washedOrShrunk:true } },
  { id:'own-lvc55501', productId:'lvc-55501', category:'하의', size:'W32', feedback:{ areas:{ 허리:'다소 큼', 엉덩이:'다소 큼' } } },
  { id:'own-fullcount', productId:'fullcount-1101', category:'하의', size:'W30', feedback:{ areas:{ 전체:'기존에도 약간 타이트' } } },
  { id:'own-orslow', productId:'orslow-fatigue', category:'하의', size:'Size 3', feedback:{ overall:5, areas:{ 허리:'어저스터 사용' }, note:'만족. 한 번 롤업해서 착용' } },
  { id:'own-rrl', productId:'rrl-chino', category:'하의', size:'W30', feedback:{ overall:5, note:'만족. 신발에 따라 기장 궁합이 달라짐' } },
  { id:'own-santiago-slacks', productId:'another-santiago-slacks', category:'하의', size:'Size 0', feedback:{ overall:3, areas:{ 허리:'현재 타이트' }, note:'실루엣 만족' } },
  { id:'own-santiago-chino', productId:'another-santiago-chino', category:'하의', size:'Size 2', feedback:{ overall:2, areas:{ 볼륨:'과도함', 기장:'과도함' }, note:'볼륨과 기장 모두 불만족' } },
  { id:'own-homme', productId:'homme-plisse', category:'하의', feedback:{} },
  { id:'own-paraboot', productId:'paraboot-chambord', category:'신발', feedback:{} },
  { id:'own-redwing', productId:'red-wing-8111', category:'신발', feedback:{} },
  { id:'own-converse', productId:'converse-chuck70', category:'신발', feedback:{} }
];
