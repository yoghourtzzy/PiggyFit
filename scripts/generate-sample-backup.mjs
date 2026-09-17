import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'assets/pigs/pig-data.js'), 'utf8');
const sandbox = { window: {} };
new Function('window', src)(sandbox.window);

function hashKey(key){let n=2166136261;for(const c of key){n^=c.charCodeAt(0);n=Math.imul(n,16777619)}return n>>>0}
const PIGS = sandbox.window.ROLLPIG_DATA.map(pig => {
  const roll = hashKey(pig.id) % 100;
  const rarity = roll < 4 ? '传说' : roll < 16 ? '史诗' : roll < 42 ? '稀有' : '普通';
  return [pig.name, '🐷', pig.analysis, rarity, pig.description, pig.id, `./assets/pigs/images/${pig.id}.png`];
});
function pigForDate(key){const hash=hashKey(key),roll=hash%100;const rarity=roll<4?'传说':roll<16?'史诗':roll<42?'稀有':'普通';const pool=PIGS.filter(p=>p[3]===rarity);return pool[Math.floor(hash/100)%pool.length]}
function dateKey(value){const d=new Date(value);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function shiftDate(key,days){const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+days);return dateKey(d)}

const BREAKFASTS = ['燕麦牛奶加半个苹果','全麦包子一个配豆浆','水煮蛋加玉米和一小把坚果','蔬菜瘦肉粥一碗'];
const LUNCHES = ['鸡胸肉沙拉和半碗糙米饭','清蒸鱼配烫青菜，米饭小份','牛肉炒西兰花，一小碗饭','豆腐青菜汤配全麦面'];
const DINNERS = ['黄瓜拌鸡丝，清淡收尾','蒸蛋加烫生菜','虾仁冬瓜汤一碗','番茄鸡蛋荞麦面小份'];
const EXERCISES = [['快走',35,'感觉轻盈，多走了一段'],['瑜伽',40,''],['力量训练',30,'今天有点累，但坚持完了'],['羽毛球',50,'出汗很多，爽'],['慢跑',32,'']];
const NO_RECORD = new Set([9]);
const MEALS_ONLY = new Set([4]);
const NO_EXERCISE = new Set([15]);

const today = dateKey(new Date());
const days = {}, weights = {}, rewards = [];
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

let weight = 68.8;
for (let offset = 200; offset >= 1; offset--) {
  const key = shiftDate(today, -offset);
  if (rand() < 0.15) continue;
  weight += rand() < 0.22 ? 0.12 : -(0.02 + rand() * 0.09);
  weights[key] = weight.toFixed(1);
}

for (let offset = 21; offset >= 1; offset--) {
  const key = shiftDate(today, -offset);
  if (NO_RECORD.has(offset)) continue;
  const day = { meals: [], exercise: null };
  days[key] = day;
  const at = (h, m) => new Date(`${key}T00:00:00`).setHours(h, m, 0, 0);
  const texts = [BREAKFASTS, LUNCHES, DINNERS];
  const times = [[8, 10], [12, 40], [19, 20]];
  const mealCount = MEALS_ONLY.has(offset) ? 2 : 3;
  for (let i = 0; i < mealCount; i++) {
    day.meals.push({ type: ['早餐', '午餐', '晚餐'][i], text: texts[i][Math.floor(rand() * texts[i].length)], image: '', imageId: '', createdAt: at(...times[i]) });
  }
  if (!MEALS_ONLY.has(offset) && !NO_EXERCISE.has(offset)) {
    const [name, minutes, note] = EXERCISES[Math.floor(rand() * EXERCISES.length)];
    day.exercise = { name, minutes: minutes + Math.floor(rand() * 10), note };
  }
  if (!MEALS_ONLY.has(offset) && !NO_EXERCISE.has(offset)) {
    const pig = pigForDate(key);
    rewards.push({ date: key, pig, rarity: pig[3], claimedAt: at(21, 0) });
  }
}

const data = {
  profile: { start: '67.5', target: '60.0', minutes: 30 },
  days,
  weights,
  rewards,
  wallet: rewards.length * 50,
  weeklyClaims: [],
  shop: { owned: ['default'], equipped: 'default' },
};
const backup = {
  format: 'light-piggy-backup',
  schemaVersion: 1,
  exportedAt: new Date().toISOString(),
  app: 'PiggyFit',
  data,
  photos: {},
};
const out = join(root, 'sample-backup.json');
writeFileSync(out, JSON.stringify(backup, null, 2));

const mealTotal = Object.values(days).reduce((n, d) => n + d.meals.length, 0);
const xp = mealTotal * 10 + Object.values(days).filter(d => d.exercise).length * 20 + Object.keys(weights).length * 10 + rewards.length * 50;
console.log(`written: ${out}`);
console.log(`days=${Object.keys(days).length} meals=${mealTotal} weights=${Object.keys(weights).length} rewards=${rewards.length} wallet=${data.wallet} level=${Math.floor(xp / 120) + 1}`);
