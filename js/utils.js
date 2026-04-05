// ============================================
// AstroLokal — Utility Functions (No Storage)
// ============================================

// --- Pythagorean Numerology ---
const PYTH_MAP = { a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,j:1,k:2,l:3,m:4,n:5,o:6,p:7,q:8,r:9,s:1,t:2,u:3,v:4,w:5,x:6,y:7,z:8 };

function reduceToSingle(n) {
  while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
    n = String(n).split('').reduce((a, d) => a + parseInt(d), 0);
  }
  return n;
}

function calcLifePath(dob) {
  if (!dob) return null;
  const digits = dob.replace(/-/g, '').split('').reduce((a, d) => a + parseInt(d), 0);
  return reduceToSingle(digits);
}

function calcDestiny(name) {
  if (!name) return null;
  const sum = name.toLowerCase().replace(/[^a-z]/g, '').split('').reduce((a, c) => a + (PYTH_MAP[c] || 0), 0);
  return reduceToSingle(sum);
}

function calcSoulUrge(name) {
  if (!name) return null;
  const vowels = 'aeiou';
  const sum = name.toLowerCase().replace(/[^a-z]/g, '').split('').filter(c => vowels.includes(c)).reduce((a, c) => a + (PYTH_MAP[c] || 0), 0);
  return reduceToSingle(sum);
}

function calcPersonality(name) {
  if (!name) return null;
  const vowels = 'aeiou';
  const sum = name.toLowerCase().replace(/[^a-z]/g, '').split('').filter(c => !vowels.includes(c)).reduce((a, c) => a + (PYTH_MAP[c] || 0), 0);
  return reduceToSingle(sum);
}

// --- Zodiac ---
function getZodiacSign(dob) {
  if (!dob) return null;
  const [_, m, d] = dob.split('-').map(Number);
  const signs = [
    [20, 'Aquarius'], [19, 'Pisces'], [20, 'Aries'], [20, 'Taurus'],
    [21, 'Gemini'], [21, 'Cancer'], [22, 'Leo'], [22, 'Virgo'],
    [22, 'Libra'], [22, 'Scorpio'], [21, 'Sagittarius'], [21, 'Capricorn']
  ];
  return d < signs[m - 1][0] ? signs[(m + 10) % 12][1] : signs[m - 1][1];
}

// --- Age Calculation ---
function calculateAge(dob) {
  if (!dob) return null;
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// --- Format Date for Display ---
function formatDate(dob) {
  if (!dob) return 'Not provided';
  const d = new Date(dob);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

// --- Moon Phase (for Tarot context) ---
function getMoonPhase() {
  const d = new Date();
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const c = Math.floor(365.25 * year) + Math.floor(30.6 * month) + day - 694039.09;
  const phase = c / 29.5305882;
  const dayOfCycle = (phase - Math.floor(phase)) * 29.5305882;
  if (dayOfCycle < 1.85) return 'New Moon 🌑';
  if (dayOfCycle < 5.53) return 'Waxing Crescent 🌒';
  if (dayOfCycle < 9.22) return 'First Quarter 🌓';
  if (dayOfCycle < 12.91) return 'Waxing Gibbous 🌔';
  if (dayOfCycle < 16.61) return 'Full Moon 🌕';
  if (dayOfCycle < 20.30) return 'Waning Gibbous 🌖';
  if (dayOfCycle < 23.99) return 'Last Quarter 🌗';
  if (dayOfCycle < 27.68) return 'Waning Crescent 🌘';
  return 'New Moon 🌑';
}
