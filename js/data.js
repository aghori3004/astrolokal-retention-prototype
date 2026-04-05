// ============================================
// AstroLokal — Data Layer (No AI, No Storage)
// ============================================

const PRACTITIONERS = [
  {
    id: 'astro-vikram',
    name: 'Astro Vikram',
    specialty: 'Vedic Astrology',
    tags: ['vedic', 'kundli', 'prashna'],
    language: 'Hindi',
    rating: 4.7,
    experience: '10 years',
    experienceLabel: 'Experience',
    coins: 20,
    originalCoins: 50,
    avatar: 'assets/vikram.png',
    color: '#FF8C42',
    initials: 'AV',
    badge: 'Top Choice',
    hasChat: true,
    hasCall: true,
    ringColor: null
  },
  {
    id: 'numero-meera',
    name: 'Numero Meera',
    specialty: 'Numerology',
    tags: ['numerology'],
    language: 'Hindi, English',
    rating: 4.5,
    experience: '7 years',
    experienceLabel: 'Experience',
    coins: 15,
    originalCoins: 40,
    avatar: 'assets/meera.png',
    color: '#9B59B6',
    initials: 'NM',
    badge: null,
    hasChat: true,
    hasCall: true,
    ringColor: '#9B59B6'
  },
  {
    id: 'tarot-kavya',
    name: 'Tarot Kavya',
    specialty: 'Tarot Card Reading',
    tags: ['tarot', 'psychic'],
    language: 'Hindi',
    rating: 4.8,
    experience: '8 years',
    experienceLabel: 'Experience',
    coins: 25,
    originalCoins: 63,
    avatar: 'assets/kavya.png',
    color: '#E91E8C',
    initials: 'TK',
    badge: 'Top Choice',
    hasChat: true,
    hasCall: true,
    ringColor: null
  },
  {
    id: 'palm-rekha',
    name: 'Palm Reader Rekha',
    specialty: 'Palmistry · Face Reading',
    tags: ['palmistry', 'face'],
    language: 'Hindi, English',
    rating: 4.6,
    experience: '24*7',
    experienceLabel: 'Availability',
    coins: 18,
    originalCoins: 45,
    avatar: 'assets/rekha.png',
    color: '#27AE60',
    initials: 'PR',
    badge: null,
    hasChat: true,
    hasCall: false,
    ringColor: '#27AE60'
  }
];

// --- Flow Type Detection ---
function getFlowType(tags) {
  const t = tags.map(x => x.toLowerCase());
  if (t.some(x => ['palmistry', 'face'].includes(x))) return 4;
  if (t.some(x => ['tarot', 'psychic', 'reiki', 'angel', 'life_coach'].includes(x))) return 3;
  if (t.some(x => ['numerology'].includes(x))) return 2;
  return 1; // Default: Birth Chart flow
}

// --- Flow Steps per Type ---
function getFlowSteps(flowType) {
  switch (flowType) {
    case 1: return ['welcome', 'name', 'dob', 'tob', 'pob', 'gender', 'topic', 'subtopic', 'question', 'brief'];
    case 2: return ['welcome', 'birthname', 'currentname', 'dob', 'topic', 'subtopic', 'question', 'brief'];
    case 3: return ['welcome', 'firstname', 'dob_optional', 'mood', 'topic', 'subtopic', 'question', 'brief'];
    case 4: return ['welcome', 'firstname', 'dob_optional', 'photo', 'topic', 'subtopic', 'question', 'brief'];
    default: return ['welcome', 'name', 'topic', 'question', 'brief'];
  }
}

// --- Topics ---
const TOPICS = [
  { id: 'marriage', label: 'Marriage & Relationships', emoji: '💍' },
  { id: 'career', label: 'Career & Job', emoji: '💼' },
  { id: 'finance', label: 'Finance & Wealth', emoji: '💰' },
  { id: 'education', label: 'Education', emoji: '🎓' },
  { id: 'love', label: 'Love & Compatibility', emoji: '❤️' },
  { id: 'health', label: 'Health', emoji: '🏥' },
  { id: 'family', label: 'Family Issues', emoji: '👨‍👩‍👧' },
  { id: 'general', label: 'General Guidance', emoji: '🔮' }
];

// --- Follow-up Options per Topic ---
const SUBTOPICS = {
  marriage: ['Marriage timing / Muhurat', 'Manglik status check', 'Kundli matching for partner', 'Divorce or separation concerns', 'Second marriage prospects'],
  career: ['Career growth / Promotion', 'Job change timing', 'Business prospects', 'Government job chances', 'Foreign settlement'],
  finance: ['Investment timing', 'Debt resolution', 'Property purchase', 'Sudden gains / Lottery', 'Financial stability'],
  education: ['Exam results', 'Higher education abroad', 'Competitive exams', 'Subject selection', 'Academic performance'],
  love: ['Current relationship future', 'Finding a partner', 'Compatibility check', 'Breakup or reunion', 'Love vs. arranged marriage'],
  health: ['Chronic illness outlook', 'Mental health support', 'Surgery timing', 'Recovery period', 'Family member health'],
  family: ['Parent-child issues', 'Sibling disputes', 'Joint family conflicts', 'Inheritance matters', 'Elder care'],
  general: ['Lucky dates this month', 'Name correction', 'Gemstone recommendation', 'Vaastu advice', 'Spiritual guidance']
};

// --- Indian Cities for Autocomplete ---
const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune',
  'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam',
  'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut',
  'Rajkot', 'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai',
  'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada',
  'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Chandigarh', 'Guwahati', 'Solapur',
  'Hubli', 'Tiruchirappalli', 'Bareilly', 'Moradabad', 'Mysore'
];

// --- Mood Options (Flow 3: Intuitive) ---
const MOODS = [
  { id: 'anxious', label: 'Anxious / Worried', emoji: '😟' },
  { id: 'confused', label: 'Confused / Lost', emoji: '🤔' },
  { id: 'hopeful', label: 'Hopeful / Curious', emoji: '🌟' },
  { id: 'heartbroken', label: 'Heartbroken / Sad', emoji: '💔' },
  { id: 'excited', label: 'Excited / Optimistic', emoji: '😊' },
  { id: 'neutral', label: 'Neutral / Just Checking', emoji: '😐' }
];
