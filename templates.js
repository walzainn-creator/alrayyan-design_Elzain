/* ============ الريان للتصميم — القوالب الجاهزة ============ */
'use strict';
const SH = (b = 22, y = 10, c = 'rgba(0,0,0,.55)', x = 0) => ({ on: true, c, b, x, y });
const YEL = { t: 'lin', a: 90, s: [[0, '#fff27a'], [.55, '#ffd60a'], [1, '#ffb000']] };
const tT = (text, x, y, fs, p = {}) => ({ type: 'text', text, x, y, fs, font: 'Cairo', weight: 900, fill: '#ffffff', align: 'center', ...p });
const tS = (kind, x, y, w, h, p = {}) => ({ type: 'shape', kind, x, y, w, h, fill: '#ffc400', ...p });
const tI = (x, y, w, h, p = {}) => ({ type: 'image', asset: null, x, y, w, h, ...p });
const tD = (kind, x, y, w, h, p = {}) => ({ type: 'deco', kind, x, y, w, h, color: '#ffffff', seed: 7, ...p });
const tC = (icon, x, y, s, p = {}) => ({ type: 'icon', icon, x, y, w: s, h: s, fill: '#ffffff', ...p });
const FULL = (d, kind, p = {}) => tD(kind, d.w / 2, d.h / 2, d.w, d.h, { locked: true, ...p });

const TEMPLATES = [];
function addT(n, w, h, bg, build, extra = {}) { const d = { w, h }; TEMPLATES.push({ n, w, h, bg, objs: build(d), ...extra }); }

/* 1) عرض قوي — مطعم */
addT('عرض قوي — مطاعم', 1024, 1536, { t: 'rad', cy: -.25, r: 1.25, s: [[0, '#b3121a'], [.55, '#5f070d'], [1, '#1c0203']] }, d => [
  FULL(d, 'smoke', { color: '#ff3d00', color2: '#000000', count: 18, seed: 5, op: .9 }),
  tD('rays', 250, 250, 900, 900, { color: '#ff9f1c', count: 30, op: .16, locked: true }),
  FULL(d, 'vignette', { color: '#000000', op: .9 }),
  tS('ellipse', 250, 245, 380, 380, { fill: { t: 'rad', s: [[0, '#ff3d00'], [.6, '#c1000f'], [1, '#6b0008']] }, st: { on: true, c: '#ffc400', w: 12 }, sh: SH(30, 14) }),
  tS('ring', 250, 245, 330, 330, { fill: '#ffd60a', th: .025 }),
  tD('flame', 250, 165, 260, 230, { color: '#ff9f1c', color2: '#e10600', seed: 4 }),
  tT('اسم المطعم', 250, 305, 64, { font: 'Lalezar', weight: 400, st: { on: true, c: '#7a0010', w: 7 }, sh: SH(10, 5), rot: -4 }),
  tD('attention', 505, 95, 110, 110, { color: '#ffd60a', rot: -8 }),
  tT('عرض قوي', 735, 150, 138, { font: 'Lalezar', weight: 400, fill: YEL, st: { on: true, c: '#c1000f', w: 7 }, st2: { on: true, c: '#3a0007', w: 5 }, ext: { on: true, c: '#3a0007', d: 14, a: 100 }, rot: -5, sh: SH(26, 14) }),
  tT('من مطعم الدار', 740, 285, 56, { font: 'Lalezar', weight: 400, fill: '#7a0010', plate: { on: true, k: 'brush2', c: { t: 'lin', a: 0, s: [[0, '#ffc400'], [1, '#fff27a']] }, seed: 9 }, rot: -4, sh: SH(14, 8) }),
  tT('اشتري برجر لحم\nأو دجاج', 760, 420, 50, { font: 'Cairo', weight: 900, lh: 1.25, sh: SH(10, 4) }),
  tT('واحصل على مشروب', 745, 560, 52, { plate: { on: true, k: 'brush', c: '#e10600', seed: 13 }, rot: -3, sh: SH(18, 8) }),
  tT('مجاناً', 790, 665, 120, { font: 'Lalezar', weight: 400, fill: YEL, st: { on: true, c: '#7a0010', w: 6 }, ext: { on: true, c: '#3a0007', d: 10, a: 100 }, rot: -4 }),
  tI(285, 640, 500, 420, { ph: 'صورة الوجبة', sh: SH(30, 18), mask: 'round', mr: .08 }),
  tD('attention', 960, 790, 100, 100, { color: '#ffd60a', flipX: true }),
  tT('والكريب', 260, 935, 118, { font: 'Lalezar', weight: 400, fill: YEL, st: { on: true, c: '#7a0010', w: 6 }, sh: SH(16, 8) }),
  tT('بدل', 370, 1045, 62, { font: 'Cairo', weight: 900 }),
  tT('1.5', 215, 1045, 80, { font: 'Cairo', weight: 900, strike: { on: true, c: '#e10600', w: .1 } }),
  tT('بـ 1.2 فقط', 265, 1165, 92, { font: 'Lalezar', weight: 400, plate: { on: true, k: 'brush', c: '#e10600', seed: 21 }, sh: SH(18, 8) }),
  tI(745, 1010, 520, 420, { ph: 'صورة المنتج الثاني', mask: 'round', mr: .06, sh: SH(30, 16), bd: { on: true, c: '#ffffff', w: 6 } }),
  tT('فقط اليوم الجمعة\n18 / ديسمبر', 560, 1300, 60, { font: 'Lalezar', weight: 400, fill: '#7a0010', lh: 1.15, plate: { on: true, k: 'brush', c: { t: 'lin', a: 0, s: [[0, '#ffc400'], [1, '#fff27a']] }, seed: 31 }, sh: SH(18, 8) }),
  tS('round', 905, 1300, 150, 150, { fill: '#ffffff', r: 28, sh: SH(18, 8), rot: 6 }),
  tC('calendar', 905, 1302, 112, { fill: '#e10600', rot: 6 }),
  tT('لا تفوت الفرصة !', 160, 1330, 46, { font: 'Aref Ruqaa', weight: 700, rot: -12, sh: SH(8, 3) }),
  tS('pill', 512, 1452, 920, 104, { fill: 'rgba(25,0,3,.72)', st: { on: true, c: '#ffc400', w: 3 } }),
  tS('rect', 368, 1452, 3, 56, { fill: '#ffc400' }), tS('rect', 656, 1452, 3, 56, { fill: '#ffc400' }),
  ...[['star', 'عروض مميزة', 800], ['restaurant', 'مذاق لذيذ', 512], ['check', 'جودة عالية', 224]].flatMap(([ic, l, x]) => [
    tS('ellipse', x + 100, 1452, 58, 58, { fill: '#ffc400' }), tC(ic, x + 100, 1452, 36, { fill: '#7a0010' }),
    tT(l, x - 32, 1452, 31, { weight: 700 })])
], { tags: ['مطاعم', 'عروض'] });

/* 2) بطاقة منتج فاخرة */
addT('بطاقة منتج فاخرة', 1400, 800, { t: 'rad', cx: -.4, r: 1.3, s: [[0, '#5a3720'], [.5, '#2b1a12'], [1, '#0f0805']] }, d => [
  tD('glow', 420, 410, 760, 760, { color: '#d4af37', op: .35, locked: true }),
  FULL(d, 'bokeh', { color: '#d4af37', color2: '#f7e7a1', count: 22, op: .55 }),
  tI(420, 410, 560, 560, { mask: 'ellipse', ph: 'صورة المنتج', sh: SH(40, 20), bd: { on: true, c: { t: 'lin', a: 90, s: [[0, '#8a6d1d'], [.3, '#f7e7a1'], [.6, '#d4af37'], [1, '#8a6d1d']] }, w: 8 } }),
  tD('sparkles', 300, 180, 320, 260, { color: '#f7e7a1', color2: '#d4af37', count: 6 }),
  tT('اسم المقهى', 1220, 80, 36, { font: 'El Messiri', weight: 700, fill: '#f7e7a1' }),
  tT('هوت شوكلت', 1000, 290, 120, { font: 'Reem Kufi', weight: 700, fill: LIB.gold, sh: SH(20, 8) }),
  tT('HOT CHOCOLATE', 1000, 405, 42, { font: 'Montserrat', weight: 700, fill: '#f7e7a1', ls: 8 }),
  tD('divider', 1000, 475, 440, 30, { fill: LIB.gold }),
  tT('مذاق دافئ وغني بالشوكولاتة الفاخرة', 1000, 545, 34, { font: 'Tajawal', weight: 500, fill: '#e6c9a8' }),
  tS('tag', 1000, 665, 380, 116, { fill: LIB.gold, sh: SH(20, 8) }),
  tT('1.500 ر.ع', 1030, 667, 54, { fill: '#2b1a12' }),
  FULL(d, 'corners', { fill: LIB.gold, op: .9 })
], { tags: ['مقاهي'] });

/* 3) استيكر خصم */
addT('استيكر خصم دائري', 1000, 1000, 'none', d => [
  tS('burst', 500, 500, 950, 950, { n: 24, inner: .87, fill: { t: 'lin', a: 90, s: [[0, '#ff3d00'], [1, '#a1001b']] }, st: { on: true, c: '#ffffff', w: 16 }, sh: SH(24, 12) }),
  tS('ellipse', 500, 500, 760, 760, { fill: null, st: { on: true, c: '#ffd60a', w: 6, dash: true } }),
  tT('خصم', 500, 290, 130, { font: 'Lalezar', weight: 400, sh: SH(10, 5) }),
  tT('50%', 500, 505, 270, { font: 'Anton', weight: 400, fill: YEL, st: { on: true, c: '#7a0010', w: 8 }, ext: { on: true, c: '#4a0008', d: 14, a: 100 } }),
  tT('لفترة محدودة', 500, 735, 60, { fill: '#b3001b', plate: { on: true, k: 'ribbon', c: '#ffffff', px: 70 } }),
  tD('sparkles', 500, 500, 900, 900, { color: '#ffffff', count: 8, locked: true })
], { tags: ['استيكرات'] });

/* 4) الافتتاح الكبير */
addT('الافتتاح الكبير — ذهبي', 1080, 1350, { t: 'rad', cy: -.3, s: [[0, '#2e2716'], [.55, '#0e0c08'], [1, '#000000']] }, d => [
  FULL(d, 'rays', { color: '#d4af37', count: 36, op: .1 }),
  FULL(d, 'pattern', { color: '#d4af37', op: .07 }),
  tD('confetti', 540, 330, 1000, 560, { color: '#d4af37', color2: '#f7e7a1', count: 46, op: .85, locked: true }),
  tC('crown', 540, 245, 170, { fill: LIB.gold, sh: SH(40, 0, 'rgba(212,175,55,.6)') }),
  tT('الافتتاح', 540, 455, 170, { font: 'Reem Kufi', weight: 700, fill: LIB.gold, sh: SH(24, 10) }),
  tT('الكبير', 540, 620, 130, { font: 'Reem Kufi', weight: 700, fill: LIB.gold, sh: SH(24, 10) }),
  tS('ribbon2', 540, 810, 780, 130, { fill: { t: 'lin', a: 90, s: [[0, '#e10600'], [1, '#7a0010']] }, sh: SH(20, 10) }),
  tT('خصومات تصل إلى 50%', 540, 790, 50),
  tT('يوم الخميس 25 ديسمبر', 540, 960, 52, { font: 'Tajawal', weight: 700, fill: '#f7e7a1' }),
  tD('divider', 540, 1040, 520, 30, { fill: LIB.gold }),
  tT('مسقط — شارع السلطان قابوس', 540, 1110, 40, { font: 'Tajawal', weight: 500 }),
  FULL(d, 'frame', { fill: LIB.gold }),
  tD('corners', 540, 675, 960, 1230, { fill: LIB.gold, locked: true })
], { tags: ['مناسبات'] });

/* 5) قهوة */
addT('قهوتك المفضلة', 1080, 1080, { t: 'lin', a: 135, s: [[0, '#f6ead8'], [1, '#e2c3a0']] }, d => [
  FULL(d, 'dots', { color: '#a47148', op: .18 }),
  tS('blob', 720, 560, 740, 740, { fill: '#5d3a1a', seed: 7 }),
  tI(720, 560, 600, 600, { mask: 'ellipse', ph: 'صورة القهوة', sh: SH(30, 16) }),
  tD('d_steam', 720, 170, 180, 150, { color: '#5d3a1a' }),
  tT('قهوتك\nالمفضلة', 255, 330, 112, { font: 'Lalezar', weight: 400, fill: '#3e2412', lh: 1.05 }),
  tT('بانتظارك كل صباح', 255, 545, 44, { font: 'Marhey', weight: 700, fill: '#8b5a2b' }),
  tD('d_underline', 255, 610, 320, 50, { color: '#c19a6b' }),
  tS('seal', 250, 780, 270, 270, { fill: '#3e2412', n: 16, sh: SH(18, 8) }),
  tT('0.800\nر.ع', 250, 782, 58, { fill: '#f7e7a1', lh: 1.05 }),
  tS('pill', 540, 1000, 560, 86, { fill: '#3e2412' }),
  tC('phone', 330, 1000, 40, { fill: '#d4af37' }),
  tT('9XXX XXXX', 560, 1000, 42, { font: 'Poppins', weight: 700 })
], { tags: ['مقاهي'] });

/* 6) ستوري */
addT('ستوري — عروض الأسبوع', 1080, 1920, { t: 'lin', a: 110, s: [[0, '#2d0b3a'], [.55, '#7b2cbf'], [1, '#f72585']] }, d => [
  FULL(d, 'bokeh', { color: '#ffffff', color2: '#ff9e00', count: 32, op: .7 }),
  tD('glow', 540, 980, 1000, 1000, { color: '#ff9e00', op: .35, locked: true }),
  tT('عروض', 540, 290, 210, { font: 'Lalezar', weight: 400, ext: { on: true, c: '#3c096c', d: 14, a: 100 }, sh: SH(24, 12) }),
  tT('نهاية الأسبوع', 540, 480, 112, { font: 'Lalezar', weight: 400, fill: { t: 'lin', a: 90, s: [[0, '#ffd166'], [1, '#ff9e00']] }, st: { on: true, c: '#3c096c', w: 6 } }),
  tI(540, 1000, 820, 820, { mask: 'round', mr: .1, ph: 'صورة المنتج', sh: SH(40, 20), bd: { on: true, c: '#ffffff', w: 10 } }),
  tS('burst', 860, 650, 270, 270, { fill: '#ffd60a', n: 18, sh: SH(18, 8) }),
  tT('-30%', 860, 652, 72, { font: 'Anton', weight: 400, fill: '#7a0010', rot: -10 }),
  tS('pill', 540, 1560, 640, 130, { fill: '#ffffff', sh: SH(24, 10) }),
  tT('اطلب الآن', 540, 1560, 66, { fill: '#7b2cbf' }),
  tD('d_arrow2', 540, 1700, 130, 70, { color: '#ffffff', rot: -90 }),
  tT('اسحب للأعلى', 540, 1800, 40, { weight: 700, op: .9 })
], { tags: ['سوشيال'] });

/* 7) توصيل مجاني */
addT('توصيل مجاني', 1080, 1080, { t: 'rad', s: [[0, '#10b981'], [.6, '#065f46'], [1, '#011c14']] }, d => [
  FULL(d, 'speed', { color: '#ffffff', op: .12, count: 110 }),
  tS('blob', 540, 575, 780, 640, { fill: '#ffd60a', seed: 12 }),
  tC('truck', 540, 570, 470, { fill: '#065f46', sh: SH(20, 10) }),
  tT('توصيل', 540, 165, 150, { font: 'Lalezar', weight: 400, ext: { on: true, c: '#022c22', d: 10, a: 100 } }),
  tT('مجاني', 540, 320, 120, { font: 'Lalezar', weight: 400, fill: '#ffd60a', st: { on: true, c: '#022c22', w: 6 } }),
  tT('للطلبات فوق 5 ر.ع', 540, 870, 52, { fill: '#022c22', plate: { on: true, k: 'brush', c: '#ffffff', seed: 3 } }),
  tS('pill', 540, 995, 560, 90, { fill: '#022c22' }),
  tC('phone', 330, 995, 44, { fill: '#ffd60a' }),
  tT('9XXX XXXX', 560, 995, 44, { font: 'Poppins', weight: 700 })
], { tags: ['خدمات'] });

/* 8) جديد */
addT('ختم «جديد» ذهبي', 800, 800, 'none', d => [
  tS('seal', 400, 400, 770, 770, { fill: LIB.gold, n: 24, sh: SH(24, 10) }),
  tS('ellipse', 400, 400, 600, 600, { fill: { t: 'rad', s: [[0, '#2a2416'], [1, '#0b0b0f']] }, st: { on: true, c: '#f7e7a1', w: 6 } }),
  tT('جديد', 400, 355, 190, { font: 'Lalezar', weight: 400, fill: LIB.gold }),
  tT('NEW', 400, 530, 80, { font: 'Bebas Neue', weight: 400, fill: '#f7e7a1', ls: 14 }),
  tD('sparkles', 400, 400, 700, 700, { color: '#ffffff', count: 6, locked: true })
], { tags: ['استيكرات'] });

/* 9) عيد مبارك */
addT('تهنئة عيد مبارك', 1080, 1350, { t: 'rad', cy: -.3, s: [[0, '#163f73'], [.55, '#081c3a'], [1, '#020812']] }, d => [
  FULL(d, 'pattern', { color: '#d4af37', op: .08 }),
  FULL(d, 'stars', { color: '#f7e7a1', color2: '#d4af37', count: 30, op: .7 }),
  tC('moon', 540, 330, 330, { fill: LIB.gold, rot: -20, sh: SH(60, 0, 'rgba(212,175,55,.55)') }),
  tC('lantern', 290, 250, 150, { fill: LIB.gold }), tC('lantern', 800, 230, 115, { fill: LIB.gold }),
  tT('عيد مبارك', 540, 700, 180, { font: 'Aref Ruqaa', weight: 700, fill: LIB.gold, sh: SH(24, 10) }),
  tT('كل عام وأنتم بخير', 540, 880, 70, { font: 'Amiri', weight: 700, fill: '#f7e7a1' }),
  tD('divider', 540, 980, 520, 34, { fill: LIB.gold }),
  tT('اسم الجهة', 540, 1100, 52, { font: 'El Messiri', weight: 700 }),
  FULL(d, 'corners', { fill: LIB.gold })
], { tags: ['مناسبات'] });

/* 10) إفطار 80×120 */
addT('استيكر الفطور 80×120 سم', 1600, 2400, { t: 'lin', a: 90, s: [[0, '#ffd166'], [.5, '#ff9f1c'], [1, '#e85d04']] }, d => [
  tD('rays', 800, 700, 1600, 1400, { color: '#fff7d6', count: 32, op: .35, locked: true }),
  FULL(d, 'halftone', { color: '#ffffff', op: .14 }),
  tT('إفطاركم', 800, 290, 260, { font: 'Lalezar', weight: 400, fill: '#7a0010', st: { on: true, c: '#ffffff', w: 12 }, ext: { on: true, c: '#3a0007', d: 16, a: 100 } }),
  tT('عندنا', 800, 540, 220, { font: 'Lalezar', weight: 400, plate: { on: true, k: 'brush2', c: '#b3001b', seed: 4 }, sh: SH(24, 12) }),
  tI(400, 1050, 560, 560, { mask: 'ellipse', ph: 'صورة 1', bd: { on: true, c: '#ffffff', w: 14 }, sh: SH(30, 14) }),
  tI(1200, 1050, 560, 560, { mask: 'ellipse', ph: 'صورة 2', bd: { on: true, c: '#ffffff', w: 14 }, sh: SH(30, 14) }),
  tI(800, 1620, 600, 600, { mask: 'ellipse', ph: 'صورة 3', bd: { on: true, c: '#ffffff', w: 14 }, sh: SH(30, 14) }),
  tT('شكشوكة', 400, 1395, 76, { font: 'Lalezar', weight: 400, fill: '#7a0010' }),
  tT('فول بالسمن', 1200, 1395, 76, { font: 'Lalezar', weight: 400, fill: '#7a0010' }),
  tS('seal', 620, 830, 210, 210, { fill: '#b3001b', n: 14, sh: SH(14, 6) }), tT('0.500', 620, 832, 60),
  tS('seal', 1420, 830, 210, 210, { fill: '#b3001b', n: 14, sh: SH(14, 6) }), tT('0.600', 1420, 832, 60),
  tS('rect', 800, 2270, 1600, 260, { fill: '#7a0010' }),
  tT('يومياً من 6 صباحاً حتى 11 ظهراً', 800, 2225, 64, { fill: '#ffd166' }),
  tT('اسم المطعم — 9XXX XXXX', 800, 2330, 56)
], { cm: [80, 120], tags: ['مطاعم', 'استيكرات'] });

/* 11) مطلوب موظفين */
addT('إعلان وظائف', 1080, 1080, { t: 'lin', a: 135, s: [[0, '#03045e'], [1, '#0077b6']] }, d => [
  FULL(d, 'dots', { color: '#90e0ef', op: .16 }),
  tC('megaphone', 820, 270, 300, { fill: '#ffd60a', rot: -15, sh: SH(20, 10) }),
  tT('مطلوب', 370, 220, 150, { font: 'Lalezar', weight: 400 }),
  tT('موظفين', 370, 390, 150, { font: 'Lalezar', weight: 400, fill: '#ffd60a', st: { on: true, c: '#03045e', w: 5 } }),
  tS('round', 540, 690, 920, 330, { fill: 'rgba(255,255,255,.96)', r: 40, sh: SH(24, 12) }),
  tT('كاشير  •  مندوب توصيل  •  طاهي', 540, 640, 46, { fill: '#03045e' }),
  tT('خبرة سنة على الأقل — رواتب مجزية', 540, 745, 38, { font: 'Tajawal', weight: 700, fill: '#0077b6' }),
  tS('pill', 540, 955, 680, 100, { fill: '#ffd60a' }),
  tT('أرسل سيرتك: 9XXX XXXX', 540, 955, 42, { fill: '#03045e' })
], { tags: ['أعمال'] });

/* 12) قائمة طعام */
addT('قائمة أسعار (منيو)', 1080, 1350, { t: 'rad', cy: -.2, s: [[0, '#2b2b2b'], [1, '#0a0a0a']] }, d => [
  FULL(d, 'grain', { color: '#ffffff', color2: '#d4af37', count: 900 }),
  tT('المنيو', 540, 150, 140, { font: 'Reem Kufi', weight: 700, fill: LIB.gold }),
  tT('MENU', 540, 260, 46, { font: 'Montserrat', weight: 700, fill: '#f7e7a1', ls: 16 }),
  tD('divider', 540, 320, 600, 30, { fill: LIB.gold }),
  ...[['برجر لحم', '1.800'], ['برجر دجاج', '1.500'], ['شاورما', '0.700'], ['بطاطس', '0.500'], ['عصير طازج', '0.800'], ['كريب نوتيلا', '1.200']].flatMap(([n, p], i) => [
    tT(n, 780, 430 + i * 120, 52, { font: 'Cairo', weight: 700 }),
    tS('line', 540, 430 + i * 120 + 2, 180, 3, { fill: 'rgba(212,175,55,.5)' }),
    tT(p, 280, 430 + i * 120, 52, { font: 'Poppins', weight: 700, fill: '#f7e7a1' })]),
  tS('pill', 540, 1230, 560, 86, { fill: LIB.gold }),
  tT('للطلب 9XXX XXXX', 540, 1230, 40, { fill: '#111111' }),
  FULL(d, 'frame', { fill: LIB.gold, op: .8 })
], { tags: ['مطاعم'] });
