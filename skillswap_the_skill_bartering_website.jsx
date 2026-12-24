import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeftRight,
  Sparkles,
  Inbox,
  Calendar,
  BookOpen,
  Target,
  ShieldAlert,
  Video,
  ClipboardList,
  FlaskConical,
  Flame,
  MessageSquare,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Star,
  Ban,
  Flag,
  LogOut,
  User,
  ChevronRight,
  ChevronDown,
  Lock,
  ExternalLink,
  RotateCcw,
  Send,
  Check,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  Clock,
  Award,
  Layers,
  Info,
  X
} from 'lucide-react';

// ============================================================
// CONSTANTS & SEEDED DEMO DATA
// ============================================================

const STORAGE_KEY = 'skillswap_app_v2';
const MAX_ACTIVE_REQUESTS = 5;
const MAX_THREE_WAY_CYCLES = 6;
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const LEVEL_WEIGHT = { Beginner: 1, Intermediate: 2, Advanced: 3 };

const REPORT_REASONS = [
  'Spam or promotional content',
  'No-show or unresponsiveness',
  'Inappropriate behavior',
  'Misrepresented skill level',
  'Harassment or safety concern'
];

const INITIAL_USERS = [
  {
    id: 'u_arjun',
    name: 'Arjun',
    role: 'Frontend Engineer & Product Designer',
    email: 'arjun@demo.skillswap',
    phone: '+91 98765 11111',
    avatar: 'A',
    color: 'from-emerald-500 to-teal-600',
    trustScore: 4.8,
    completedSwaps: 5,
    verified: true,
    offered: [
      { skill: 'UI/UX Design', level: 'Advanced' },
      { skill: 'Web Dev', level: 'Advanced' }
    ],
    wanted: [
      { skill: 'Python', level: 'Intermediate' },
      { skill: 'Spanish', level: 'Beginner' }
    ]
  },
  {
    id: 'u_rohan',
    name: 'Rohan',
    role: 'Operations Analyst & Debate Coach',
    email: 'rohan@demo.skillswap',
    phone: '+91 98765 22222',
    avatar: 'R',
    color: 'from-amber-500 to-orange-600',
    trustScore: 4.7,
    completedSwaps: 4,
    verified: true,
    offered: [
      { skill: 'Public Speaking', level: 'Advanced' },
      { skill: 'Excel', level: 'Advanced' }
    ],
    wanted: [
      { skill: 'Python', level: 'Intermediate' },
      { skill: 'Data Science', level: 'Beginner' }
    ]
  },
  {
    id: 'u_kabir',
    name: 'Kabir',
    role: 'Indie Filmmaker & Musician',
    email: 'kabir@demo.skillswap',
    phone: '+91 98765 33333',
    avatar: 'K',
    color: 'from-rose-500 to-pink-600',
    trustScore: 4.9,
    completedSwaps: 8,
    verified: true,
    offered: [
      { skill: 'Guitar', level: 'Advanced' },
      { skill: 'Video Editing', level: 'Intermediate' }
    ],
    wanted: [
      { skill: 'Excel', level: 'Beginner' },
      { skill: '3D CAD', level: 'Beginner' }
    ]
  },
  {
    id: 'u_meera',
    name: 'Meera',
    role: 'Data Scientist & Polyglot',
    email: 'meera@demo.skillswap',
    phone: '+91 98765 44444',
    avatar: 'M',
    color: 'from-sky-500 to-blue-600',
    trustScore: 4.8,
    completedSwaps: 7,
    verified: true,
    offered: [
      { skill: 'Data Science', level: 'Advanced' },
      { skill: 'Spanish', level: 'Advanced' }
    ],
    wanted: [
      { skill: 'Video Editing', level: 'Beginner' },
      { skill: 'Photography', level: 'Beginner' }
    ]
  },
  {
    id: 'u_priya',
    name: 'Priya',
    role: 'Portrait Photographer & Chess Player',
    email: 'priya@demo.skillswap',
    phone: '+91 98765 55555',
    avatar: 'P',
    color: 'from-purple-500 to-fuchsia-600',
    trustScore: 4.6,
    completedSwaps: 3,
    verified: true,
    offered: [
      { skill: 'Photography', level: 'Advanced' },
      { skill: 'Chess', level: 'Intermediate' }
    ],
    wanted: [
      { skill: 'Web Dev', level: 'Beginner' },
      { skill: 'Public Speaking', level: 'Beginner' }
    ]
  }
];

const INITIAL_REQUESTS = [
  {
    id: 'req_seed_1',
    type: '2-way',
    signature: '2way::u_rohan>u_arjun:public speaking|u_arjun>u_rohan:web dev',
    fromId: 'u_rohan',
    toId: 'u_arjun',
    edges: [
      { from: 'u_rohan', to: 'u_arjun', skill: 'Public Speaking' },
      { from: 'u_arjun', to: 'u_rohan', skill: 'Web Dev' }
    ],
    status: 'pending',
    createdAt: '2026-12-24T11:00:00Z'
  }
];

const INITIAL_EXCHANGES = [
  {
    id: 'ex_seed_active',
    type: '2-way',
    participants: ['u_arjun', 'u_meera'],
    edges: [
      { from: 'u_arjun', to: 'u_meera', skill: 'UI/UX Design' },
      { from: 'u_meera', to: 'u_arjun', skill: 'Spanish' }
    ],
    status: 'active', // active | completed
    createdAt: '2026-12-20T09:00:00Z',
    meetLink: 'https://meet.google.com/new',
    homework: [
      {
        id: 'hw_1',
        assignedBy: 'u_meera',
        title: 'Practice 15 common Spanish greetings & introduce yourself aloud',
        done: true
      },
      {
        id: 'hw_2',
        assignedBy: 'u_arjun',
        title: 'Create a simple 3-screen mobile wireframe in Figma',
        done: false
      }
    ],
    tests: [
      {
        id: 'ts_1',
        postedBy: 'u_meera',
        prompt: 'Translate: "I would like to learn a new skill with you this weekend."',
        passed: false
      }
    ],
    accountability: {
      streak: 3,
      logs: [
        { id: 'log_1', userId: 'u_arjun', note: 'Completed Day 3 vocab flashcards!', date: 'Dec 24' },
        { id: 'log_2', userId: 'u_meera', note: 'Finished wireframe draft for landing page', date: 'Dec 23' }
      ]
    },
    messages: [
      {
        id: 'msg_1',
        senderId: 'u_meera',
        text: 'Hey! Excited to swap Spanish for UI/UX Design. Want to do chat check-ins before our Meet?',
        time: '10:15 AM'
      },
      {
        id: 'msg_2',
        senderId: 'u_arjun',
        text: 'Sounds great! I just added a Figma homework task for you.',
        time: '10:18 AM'
      }
    ],
    ratings: {}
  },
  {
    id: 'ex_seed_history',
    type: '2-way',
    participants: ['u_arjun', 'u_kabir'],
    edges: [
      { from: 'u_arjun', to: 'u_kabir', skill: 'Web Dev' },
      { from: 'u_kabir', to: 'u_arjun', skill: 'Video Editing' }
    ],
    status: 'completed',
    createdAt: '2026-12-01T10:00:00Z',
    completedAt: '2026-12-12T18:00:00Z',
    meetLink: 'https://meet.google.com/new',
    homework: [],
    tests: [],
    accountability: { streak: 5, logs: [] },
    messages: [],
    ratings: {
      u_arjun: { stars: 5, note: 'Kabir taught me Premiere Pro shortcuts in just two sessions!' },
      u_kabir: { stars: 5, note: 'Super clear Web Dev walkthrough. Worth every minute.' }
    }
  }
];

// ============================================================
// MATCHING HELPERS
// ============================================================

function norm(s) {
  return (s || '').trim().toLowerCase();
}

function findSkillMatch(teacher, learner) {
  for (const off of teacher.offered || []) {
    for (const want of learner.wanted || []) {
      if (norm(off.skill) === norm(want.skill)) {
        return {
          skill: off.skill,
          teacherLevel: off.level,
          learnerLevel: want.level
        };
      }
    }
  }
  return null;
}

function computeRecommendations(activeUser, allUsers, blockedPairs) {
  if (!activeUser) return { twoWay: [], threeWay: [], oneWay: [] };

  const isBlocked = (a, b) =>
    blockedPairs.includes(`${a}::${b}`) || blockedPairs.includes(`${b}::${a}`);

  const eligible = allUsers.filter(
    (u) => u.id !== activeUser.id && !isBlocked(activeUser.id, u.id)
  );

  const twoWay = [];
  const oneWay = [];

  for (const other of eligible) {
    const aToB = findSkillMatch(activeUser, other);
    const bToA = findSkillMatch(other, activeUser);

    if (aToB && bToA) {
      const edges = [
        { from: activeUser.id, to: other.id, skill: aToB.skill, teacherLevel: aToB.teacherLevel },
        { from: other.id, to: activeUser.id, skill: bToA.skill, teacherLevel: bToA.teacherLevel }
      ];
      twoWay.push({
        id: `2way::${[activeUser.id, other.id].sort().join('-')}`,
        type: '2-way',
        participants: [activeUser, other],
        edges,
        signature: `2way::${activeUser.id}>${other.id}:${norm(aToB.skill)}|${other.id}>${activeUser.id}:${norm(bToA.skill)}`
      });
    } else if (aToB) {
      // People who want to learn what current user is willing to teach
      oneWay.push({
        id: `1way::${activeUser.id}>${other.id}:${norm(aToB.skill)}`,
        type: '1-way',
        participants: [activeUser, other],
        edges: [{ from: activeUser.id, to: other.id, skill: aToB.skill, teacherLevel: aToB.teacherLevel }],
        signature: `1way::${activeUser.id}>${other.id}:${norm(aToB.skill)}`
      });
    }
  }

  // Bounded 3-way cycles
  const threeWay = [];
  const seen = new Set();

  for (const b of eligible) {
    if (threeWay.length >= MAX_THREE_WAY_CYCLES) break;
    const aToB = findSkillMatch(activeUser, b);
    if (!aToB) continue;

    for (const c of eligible) {
      if (threeWay.length >= MAX_THREE_WAY_CYCLES) break;
      if (c.id === b.id || isBlocked(b.id, c.id)) continue;

      const bToC = findSkillMatch(b, c);
      const cToA = findSkillMatch(c, activeUser);
      if (!bToC || !cToA) continue;

      const key = [activeUser.id, b.id, c.id].sort().join('::');
      if (seen.has(key)) continue;
      seen.add(key);

      threeWay.push({
        id: `3way::${key}`,
        type: '3-way',
        participants: [activeUser, b, c],
        edges: [
          { from: activeUser.id, to: b.id, skill: aToB.skill, teacherLevel: aToB.teacherLevel },
          { from: b.id, to: c.id, skill: bToC.skill, teacherLevel: bToC.teacherLevel },
          { from: c.id, to: activeUser.id, skill: cToA.skill, teacherLevel: cToA.teacherLevel }
        ],
        signature: `3way::${key}::${norm(aToB.skill)}-${norm(bToC.skill)}-${norm(cToA.skill)}`
      });
    }
  }

  return { twoWay, threeWay, oneWay };
}

// ============================================================
// SMALL SHARED UI
// ============================================================

function Avatar({ user, size = 'md' }) {
  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };
  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br ${
        user?.color || 'from-indigo-500 to-violet-600'
      } text-white font-bold flex items-center justify-center shrink-0 shadow-sm`}
    >
      {user?.avatar || (user?.name?.[0] || '?').toUpperCase()}
    </div>
  );
}

function LevelBadge({ level }) {
  const map = {
    Beginner: 'bg-sky-50 text-sky-700 border-sky-200',
    Intermediate: 'bg-amber-50 text-amber-700 border-amber-200',
    Advanced: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };
  return (
    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${map[level] || map.Beginner}`}>
      {level}
    </span>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore corrupted storage
    }
    return {
      users: INITIAL_USERS,
      currentUserId: null, // null => show Landing Page
      requests: INITIAL_REQUESTS,
      exchanges: INITIAL_EXCHANGES,
      blockedPairs: [],
      reports: []
    };
  });

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('recommendations');
  const [partnerTool, setPartnerTool] = useState('meet'); // meet | homework | test | accountability | chat
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Auth & Onboarding Modal state
  const [authModal, setAuthModal] = useState(null); // null | { mode: 'signup'|'login', step: 'method'|'otp'|'onboard' }
  const [authMethod, setAuthMethod] = useState('email'); // email | phone | google
  const [authContact, setAuthContact] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [onboardName, setOnboardName] = useState('');
  const [onboardRole, setOnboardRole] = useState('Student / Learner');
  const [onboardTeach, setOnboardTeach] = useState([]);
  const [onboardLearn, setOnboardLearn] = useState([]);
  const [onboardTeachInput, setOnboardTeachInput] = useState({ skill: '', level: 'Intermediate' });
  const [onboardLearnInput, setOnboardLearnInput] = useState({ skill: '', level: 'Beginner' });

  // Dashboard tool inputs
  const [newTeachSkill, setNewTeachSkill] = useState({ skill: '', level: 'Intermediate' });
  const [newLearnSkill, setNewLearnSkill] = useState({ skill: '', level: 'Beginner' });
  const [hwInput, setHwInput] = useState('');
  const [testInput, setTestInput] = useState('');
  const [checkInInput, setCheckInInput] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [meetLinkInput, setMeetLinkInput] = useState('');

  // Rating & Report modals
  const [rateTarget, setRateTarget] = useState(null);
  const [rateForm, setRateForm] = useState({ stars: 5, note: '' });
  const [reportTarget, setReportTarget] = useState(null);
  const [reportForm, setReportForm] = useState({ reason: REPORT_REASONS[0], details: '' });

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota
    }
  }, [state]);

  const showToast = (message, tone = 'success', duration = 3500) => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), duration);
  };

  const userById = useMemo(() => {
    const map = {};
    state.users.forEach((u) => (map[u.id] = u));
    return map;
  }, [state.users]);

  const currentUser = useMemo(
    () => (state.currentUserId ? userById[state.currentUserId] || null : null),
    [state.currentUserId, userById]
  );

  // Recommendations
  const recs = useMemo(
    () => computeRecommendations(currentUser, state.users, state.blockedPairs),
    [currentUser, state.users, state.blockedPairs]
  );

  // Requests for current user
  const myRequests = useMemo(() => {
    if (!currentUser) return [];
    return state.requests
      .filter((r) => r.fromId === currentUser.id || r.toId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [state.requests, currentUser]);

  const outgoingPendingCount = myRequests.filter(
    (r) => r.fromId === currentUser?.id && r.status === 'pending'
  ).length;
  const incomingPendingCount = myRequests.filter(
    (r) => r.toId === currentUser?.id && r.status === 'pending'
  ).length;

  // Exchanges split into Lined Up & History
  const linedUpExchanges = useMemo(
    () =>
      currentUser
        ? state.exchanges.filter(
            (ex) => ex.participants.includes(currentUser.id) && ex.status === 'active'
          )
        : [],
    [state.exchanges, currentUser]
  );

  const historyExchanges = useMemo(
    () =>
      currentUser
        ? state.exchanges.filter(
            (ex) => ex.participants.includes(currentUser.id) && ex.status === 'completed'
          )
        : [],
    [state.exchanges, currentUser]
  );

  const activePartnerExchange = linedUpExchanges[0] || null;
  const myBlockedIds = useMemo(
    () =>
      currentUser
        ? state.blockedPairs
            .filter((p) => p.startsWith(`${currentUser.id}::`))
            .map((p) => p.split('::')[1])
        : [],
    [state.blockedPairs, currentUser]
  );

  // Keep meetLinkInput synced
  useEffect(() => {
    if (activePartnerExchange) {
      setMeetLinkInput(activePartnerExchange.meetLink || 'https://meet.google.com/new');
    }
  }, [activePartnerExchange?.id]);

  // ============================================================
  // AUTH & ONBOARDING HANDLERS
  // ============================================================

  const openAuth = (mode) => {
    setAuthMethod('email');
    setAuthContact('');
    setGeneratedOtp('');
    setOtpInput('');
    setOtpError('');
    setOnboardName('');
    setOnboardRole('Student / Learner');
    setOnboardTeach([]);
    setOnboardLearn([]);
    setAuthModal({ mode, step: 'method' });
  };

  const handleStartOtp = (e) => {
    e.preventDefault();
    if (authMethod !== 'google' && !authContact.trim()) return;
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(otp);
    setOtpInput('');
    setOtpError('');
    setAuthModal((prev) => ({ ...prev, step: 'otp' }));
    showToast(`Demo OTP code: ${otp}`, 'info', 8000);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setOtpError('Invalid 6-digit OTP. Check the demo banner above.');
      return;
    }

    if (authModal.mode === 'login') {
      // Find matching user by email/phone or fall back to first demo user
      const match = state.users.find(
        (u) =>
          (u.email && norm(u.email) === norm(authContact)) ||
          (u.phone && norm(u.phone) === norm(authContact))
      );
      const targetUser = match || state.users[0];
      setState((prev) => ({ ...prev, currentUserId: targetUser.id }));
      setAuthModal(null);
      setActiveTab('recommendations');
      showToast(`Welcome back, ${targetUser.name}!`);
    } else {
      setAuthModal((prev) => ({ ...prev, step: 'onboard' }));
    }
  };

  const handleAddOnboardSkill = (kind) => {
    const item = kind === 'teach' ? onboardTeachInput : onboardLearnInput;
    const trimmed = item.skill.trim();
    if (!trimmed) return;
    if (kind === 'teach') {
      if (!onboardTeach.some((s) => norm(s.skill) === norm(trimmed))) {
        setOnboardTeach([...onboardTeach, { skill: trimmed, level: item.level }]);
      }
      setOnboardTeachInput({ skill: '', level: 'Intermediate' });
    } else {
      if (!onboardLearn.some((s) => norm(s.skill) === norm(trimmed))) {
        setOnboardLearn([...onboardLearn, { skill: trimmed, level: item.level }]);
      }
      setOnboardLearnInput({ skill: '', level: 'Beginner' });
    }
  };

  const handleCompleteOnboarding = (e) => {
    e.preventDefault();
    if (!onboardName.trim()) return;
    const colors = [
      'from-indigo-500 to-violet-600',
      'from-emerald-500 to-teal-600',
      'from-amber-500 to-orange-600',
      'from-rose-500 to-pink-600'
    ];
    const newUser = {
      id: `u_${Date.now()}`,
      name: onboardName.trim(),
      role: onboardRole.trim() || 'Community Member',
      email: authMethod === 'email' ? authContact.trim() : `${norm(onboardName).replace(/\s+/g, '')}@skillswap.org`,
      phone: authMethod === 'phone' ? authContact.trim() : '',
      avatar: onboardName.trim()[0].toUpperCase(),
      color: colors[Math.floor(Math.random() * colors.length)],
      trustScore: 5.0,
      completedSwaps: 0,
      verified: true,
      offered: onboardTeach.length > 0 ? onboardTeach : [{ skill: 'Python', level: 'Intermediate' }],
      wanted: onboardLearn.length > 0 ? onboardLearn : [{ skill: 'UI/UX Design', level: 'Beginner' }]
    };

    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUserId: newUser.id
    }));
    setAuthModal(null);
    setActiveTab('recommendations');
    showToast(`Welcome to SkillSwap, ${newUser.name}! Your account is verified.`);
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    setAccountMenuOpen(false);
    showToast('Logged out successfully.');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      users: INITIAL_USERS,
      currentUserId: null,
      requests: INITIAL_REQUESTS,
      exchanges: INITIAL_EXCHANGES,
      blockedPairs: [],
      reports: []
    });
    setAccountMenuOpen(false);
    showToast('Demo data reset to clean initial state.');
  };

  // ============================================================
  // REQUEST & EXCHANGE HANDLERS
  // ============================================================

  const isDuplicateRequest = (sig) =>
    state.requests.some((r) => r.signature === sig && r.status === 'pending');

  const handleSendRequest = (rec) => {
    if (isDuplicateRequest(rec.signature)) {
      showToast('A pending request for this barter already exists.', 'warning');
      return;
    }
    if (outgoingPendingCount >= MAX_ACTIVE_REQUESTS) {
      showToast(`Request limit reached (${MAX_ACTIVE_REQUESTS}/${MAX_ACTIVE_REQUESTS}).`, 'error');
      return;
    }
    const recipient = rec.participants.find((p) => p.id !== currentUser.id);
    const newReq = {
      id: `req_${Date.now()}`,
      type: rec.type,
      signature: rec.signature,
      fromId: currentUser.id,
      toId: recipient.id,
      edges: rec.edges,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setState((prev) => ({ ...prev, requests: [newReq, ...prev.requests] }));
    showToast(`Barter request sent to ${recipient.name}!`);
  };

  const handleRequestAction = (req, action) => {
    if (action === 'cancel') {
      setState((prev) => ({
        ...prev,
        requests: prev.requests.filter((r) => r.id !== req.id)
      }));
      showToast('Request cancelled.');
      return;
    }

    if (action === 'decline') {
      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === req.id ? { ...r, status: 'declined' } : r
        )
      }));
      showToast('Request declined.');
      return;
    }

    if (action === 'accept') {
      const participants = Array.from(
        new Set(req.edges.flatMap((e) => [e.from, e.to]))
      );
      const newEx = {
        id: `ex_${Date.now()}`,
        type: req.type,
        participants,
        edges: req.edges,
        status: 'active',
        createdAt: new Date().toISOString(),
        meetLink: 'https://meet.google.com/new',
        homework: [],
        tests: [],
        accountability: { streak: 0, logs: [] },
        messages: [],
        ratings: {}
      };
      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === req.id ? { ...r, status: 'accepted' } : r
        ),
        exchanges: [newEx, ...prev.exchanges]
      }));
      setActiveTab('exchanges');
      showToast('Barter accepted! Added to your Current Barter Partner & Lined Up.');
    }
  };

  // Current Barter Partner Tool Updates
  const updateExchange = (exId, updater) => {
    setState((prev) => ({
      ...prev,
      exchanges: prev.exchanges.map((ex) => (ex.id === exId ? updater(ex) : ex))
    }));
  };

  const handleSaveMeetLink = () => {
    if (!activePartnerExchange || !meetLinkInput.trim()) return;
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      meetLink: meetLinkInput.trim()
    }));
    showToast('Google Meet link saved!');
  };

  const handleAddHomework = (e) => {
    e.preventDefault();
    if (!activePartnerExchange || !hwInput.trim()) return;
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      homework: [
        { id: `hw_${Date.now()}`, assignedBy: currentUser.id, title: hwInput.trim(), done: false },
        ...(ex.homework || [])
      ]
    }));
    setHwInput('');
  };

  const handleToggleHomework = (hwId) => {
    if (!activePartnerExchange) return;
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      homework: ex.homework.map((h) => (h.id === hwId ? { ...h, done: !h.done } : h))
    }));
  };

  const handleAddTest = (e) => {
    e.preventDefault();
    if (!activePartnerExchange || !testInput.trim()) return;
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      tests: [
        { id: `ts_${Date.now()}`, postedBy: currentUser.id, prompt: testInput.trim(), passed: false },
        ...(ex.tests || [])
      ]
    }));
    setTestInput('');
  };

  const handleToggleTest = (tsId) => {
    if (!activePartnerExchange) return;
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      tests: ex.tests.map((t) => (t.id === tsId ? { ...t, passed: !t.passed } : t))
    }));
  };

  const handleAddCheckIn = (e) => {
    e.preventDefault();
    if (!activePartnerExchange || !checkInInput.trim()) return;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      accountability: {
        streak: (ex.accountability?.streak || 0) + 1,
        logs: [
          { id: `log_${Date.now()}`, userId: currentUser.id, note: checkInInput.trim(), date: today },
          ...(ex.accountability?.logs || [])
        ]
      }
    }));
    setCheckInInput('');
    showToast('Check-in logged! Streak +1');
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!activePartnerExchange || !chatInput.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateExchange(activePartnerExchange.id, (ex) => ({
      ...ex,
      messages: [
        ...(ex.messages || []),
        { id: `msg_${Date.now()}`, senderId: currentUser.id, text: chatInput.trim(), time }
      ]
    }));
    setChatInput('');
  };

  const handleSubmitRating = (e) => {
    e.preventDefault();
    if (!rateTarget) return;
    const partnerIds = rateTarget.participants.filter((id) => id !== currentUser.id);

    setState((prev) => ({
      ...prev,
      exchanges: prev.exchanges.map((ex) =>
        ex.id === rateTarget.id
          ? {
              ...ex,
              status: 'completed',
              completedAt: new Date().toISOString(),
              ratings: {
                ...(ex.ratings || {}),
                [currentUser.id]: {
                  stars: rateForm.stars,
                  note: rateForm.note.trim() || 'Great learning exchange!'
                }
              }
            }
          : ex
      ),
      users: prev.users.map((u) => {
        if (!partnerIds.includes(u.id)) return u;
        const count = u.completedSwaps + 1;
        const score = Number(((u.trustScore * u.completedSwaps + rateForm.stars) / count).toFixed(2));
        return { ...u, completedSwaps: count, trustScore: Math.min(5, score) };
      })
    }));
    setRateTarget(null);
    setRateForm({ stars: 5, note: '' });
    showToast('Exchange completed & moved to History!');
  };

  // Profile skill edits
  const handleAddSkill = (kind) => {
    const item = kind === 'offered' ? newTeachSkill : newLearnSkill;
    const trimmed = item.skill.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== currentUser.id) return u;
        if (u[kind].some((s) => norm(s.skill) === norm(trimmed))) return u;
        return { ...u, [kind]: [...u[kind], { skill: trimmed, level: item.level }] };
      })
    }));
    if (kind === 'offered') setNewTeachSkill({ skill: '', level: 'Intermediate' });
    else setNewLearnSkill({ skill: '', level: 'Beginner' });
    showToast(`Added "${trimmed}"!`);
  };

  const handleRemoveSkill = (kind, skillName) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? { ...u, [kind]: u[kind].filter((s) => s.skill !== skillName) }
          : u
      )
    }));
  };

  // Safety
  const handleBlock = (targetId) => {
    const key = `${currentUser.id}::${targetId}`;
    if (state.blockedPairs.includes(key)) return;
    setState((prev) => ({ ...prev, blockedPairs: [...prev.blockedPairs, key] }));
    showToast(`${userById[targetId]?.name} blocked.`, 'warning');
  };

  const handleUnblock = (targetId) => {
    const key = `${currentUser.id}::${targetId}`;
    setState((prev) => ({
      ...prev,
      blockedPairs: prev.blockedPairs.filter((p) => p !== key)
    }));
    showToast(`${userById[targetId]?.name} unblocked.`);
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!reportTarget) return;
    setState((prev) => ({
      ...prev,
      reports: [
        {
          id: `rep_${Date.now()}`,
          reporterId: currentUser.id,
          targetId: reportTarget.id,
          reason: reportForm.reason,
          details: reportForm.details.trim(),
          createdAt: new Date().toISOString()
        },
        ...prev.reports
      ]
    }));
    setReportTarget(null);
    setReportForm({ reason: REPORT_REASONS[0], details: '' });
    showToast('Report submitted.', 'warning');
  };

  // ============================================================
  // VIEW 1: LANDING PAGE (When Logged Out)
  // ============================================================

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50">
            <div className="px-4 py-3 rounded-xl shadow-lg bg-slate-900 text-white text-sm font-medium flex items-center gap-2">
              <Info className="w-4 h-4 text-indigo-400" />
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Navbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm">
                <ArrowLeftRight className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg leading-none">SkillSwap</div>
                <div className="text-[11px] text-slate-500">skill bartering app</div>
              </div>
            </div>

            <nav className="flex items-center gap-2 sm:gap-4">
              <a
                href="#about"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 hidden sm:inline"
              >
                About Us
              </a>
              <button
                onClick={() => openAuth('login')}
                className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-100 transition"
              >
                Log In
              </button>
              <button
                onClick={() => openAuth('signup')}
                className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl shadow-sm transition"
              >
                Sign Up
              </button>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <main className="flex-1">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Zero Money • Pure Knowledge Exchange
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
              Trade skills, not money
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
              The skill bartering website where students, hobbyists, and community members teach what they know to learn what they need.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => openAuth('signup')}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md transition text-sm sm:text-base"
              >
                Get Started — It&apos;s Free
              </button>
              <button
                onClick={() => openAuth('login')}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold transition text-sm sm:text-base"
              >
                Log In to Account
              </button>
            </div>
          </section>

          {/* About Us Section */}
          <section id="about" className="bg-white border-t border-slate-200 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">About Us</h2>
                <p className="mt-3 text-slate-600">
                  Useful knowledge is spread unevenly, and expensive courses block great learners. SkillSwap turns idle teaching time into real, peer-to-peer learning.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Users,
                    title: 'Direct 2-Way & 3-Way Swaps',
                    desc: 'Find a partner who wants what you teach and teaches what you want — or connect in a fair 3-person loop.'
                  },
                  {
                    icon: ClipboardList,
                    title: 'Built-In Study Workspace',
                    desc: 'Learn together using Google Meet links, shared homework, quick quizzes, accountability streaks, and chat.'
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Verified & Safe Community',
                    desc: 'OTP-verified sign-up, request limits, duplicate suppression, reporting, and one-click blocking.'
                  }
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="p-6 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900">{card.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-50 border-t border-slate-200 py-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>© 2026 SkillSwap — Trade skills, not money.</span>
            <button onClick={handleResetDemo} className="hover:text-slate-800 flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>
          </div>
        </footer>

        {/* AUTH & ONBOARDING MODAL */}
        {authModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setAuthModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Step 1: Method */}
              {authModal.step === 'method' && (
                <form onSubmit={handleStartOtp} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {authModal.mode === 'signup' ? 'Create your SkillSwap account' : 'Log in to SkillSwap'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Verify with a 6-digit OTP (simulated locally for instant testing).
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'email', label: 'Email', icon: Mail },
                      { id: 'phone', label: 'Phone', icon: Phone },
                      { id: 'google', label: 'Google', icon: ShieldCheck }
                    ].map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          type="button"
                          key={m.id}
                          onClick={() => setAuthMethod(m.id)}
                          className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition ${
                            authMethod === m.id
                              ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>

                  {authMethod === 'email' && (
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={authContact}
                        onChange={(e) => setAuthContact(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  )}

                  {authMethod === 'phone' && (
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={authContact}
                        onChange={(e) => setAuthContact(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  )}

                  {authMethod === 'google' && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                      Simulated Google OAuth: click below to receive your 6-digit verification code.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
                  >
                    {authMethod === 'google' ? 'Continue with Google' : 'Send 6-Digit OTP'}
                  </button>
                </form>
              )}

              {/* Step 2: OTP */}
              {authModal.step === 'otp' && (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Enter Verification Code</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      We sent a 6-digit OTP to verify your account.
                    </p>
                  </div>

                  {/* Clear demo OTP banner */}
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between">
                    <span>Demo OTP Code:</span>
                    <span className="font-mono font-bold text-base tracking-widest">
                      {generatedOtp}
                    </span>
                  </div>

                  <div>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      placeholder="Enter 6-digit code"
                      value={otpInput}
                      onChange={(e) => {
                        setOtpInput(e.target.value);
                        setOtpError('');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-center font-mono text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    {otpError && <p className="text-xs text-rose-600 mt-1">{otpError}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
                  >
                    Verify & Continue
                  </button>
                </form>
              )}

              {/* Step 3: Onboarding (New Sign Up) */}
              {authModal.step === 'onboard' && (
                <form onSubmit={handleCompleteOnboarding} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Set up your profile</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Tell us what you can teach and what you want to learn.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={onboardName}
                      onChange={(e) => setOnboardName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Role (e.g., Student, Freelancer)"
                      value={onboardRole}
                      onChange={(e) => setOnboardRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>

                  {/* Teach Skills */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Skills I Can Teach</label>
                    <div className="flex flex-wrap gap-1.5">
                      {onboardTeach.map((s) => (
                        <span
                          key={s.skill}
                          className="text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1"
                        >
                          {s.skill} ({s.level})
                          <button
                            type="button"
                            onClick={() =>
                              setOnboardTeach(onboardTeach.filter((x) => x.skill !== s.skill))
                            }
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="e.g., Python"
                        value={onboardTeachInput.skill}
                        onChange={(e) =>
                          setOnboardTeachInput({ ...onboardTeachInput, skill: e.target.value })
                        }
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                      />
                      <select
                        value={onboardTeachInput.level}
                        onChange={(e) =>
                          setOnboardTeachInput({ ...onboardTeachInput, level: e.target.value })
                        }
                        className="px-2 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        {LEVELS.map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAddOnboardSkill('teach')}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Learn Skills */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Skills I Want to Learn</label>
                    <div className="flex flex-wrap gap-1.5">
                      {onboardLearn.map((s) => (
                        <span
                          key={s.skill}
                          className="text-xs px-2 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-1"
                        >
                          {s.skill} ({s.level})
                          <button
                            type="button"
                            onClick={() =>
                              setOnboardLearn(onboardLearn.filter((x) => x.skill !== s.skill))
                            }
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="e.g., UI/UX Design"
                        value={onboardLearnInput.skill}
                        onChange={(e) =>
                          setOnboardLearnInput({ ...onboardLearnInput, skill: e.target.value })
                        }
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                      />
                      <select
                        value={onboardLearnInput.level}
                        onChange={(e) =>
                          setOnboardLearnInput({ ...onboardLearnInput, level: e.target.value })
                        }
                        className="px-2 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        {LEVELS.map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAddOnboardSkill('learn')}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
                  >
                    Enter SkillSwap Dashboard
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================
  // VIEW 2: MAIN DASHBOARD (When Logged In)
  // ============================================================

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2 ${
              toast.tone === 'error'
                ? 'bg-rose-600 text-white border-rose-700'
                : toast.tone === 'warning'
                ? 'bg-amber-500 text-white border-amber-600'
                : toast.tone === 'info'
                ? 'bg-indigo-600 text-white border-indigo-700'
                : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm">
              <ArrowLeftRight className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg leading-tight text-slate-900">SkillSwap</div>
              <div className="text-[11px] text-slate-500">skill bartering app</div>
            </div>
          </div>

          {/* Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => setAccountMenuOpen((o) => !o)}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/70 rounded-xl px-3 py-1.5 border border-slate-200 transition"
            >
              <Avatar user={currentUser} size="sm" />
              <div className="text-left hidden sm:block">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 leading-none">
                  Account
                </div>
                <div className="text-xs font-bold text-slate-900 leading-tight">
                  {currentUser.name}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </button>

            {accountMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-40">
                <div className="px-4 py-2 border-b border-slate-100">
                  <div className="text-sm font-bold text-slate-900">{currentUser.name}</div>
                  <div className="text-xs text-slate-500 truncate">{currentUser.role}</div>
                </div>
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase text-slate-400">
                  Switch Account
                </div>
                <div className="max-h-40 overflow-y-auto">
                  {state.users.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => {
                        setState((prev) => ({ ...prev, currentUserId: u.id }));
                        setAccountMenuOpen(false);
                        showToast(`Switched to ${u.name}`);
                      }}
                      className={`w-full px-4 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-50 ${
                        u.id === currentUser.id ? 'font-bold text-indigo-700 bg-indigo-50/50' : 'text-slate-700'
                      }`}
                    >
                      <Avatar user={u} size="sm" />
                      <span className="truncate">{u.name}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Log Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 w-full">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Avatar user={currentUser} size="lg" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="font-bold text-slate-900 truncate">{currentUser.name}</h2>
                  {currentUser.verified && (
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" title="OTP Verified" />
                  )}
                </div>
                <p className="text-xs text-slate-500 truncate">{currentUser.role}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="bg-slate-50 rounded-xl p-2 text-center border border-slate-100">
                <div className="text-sm font-bold text-amber-500 flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {currentUser.trustScore}
                </div>
                <div className="text-[11px] text-slate-500">Trust</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-2 text-center border border-slate-100">
                <div className="text-sm font-bold text-slate-900">{currentUser.completedSwaps}</div>
                <div className="text-[11px] text-slate-500">Completed</div>
              </div>
            </div>
          </div>

          <nav className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex lg:flex-col gap-1 overflow-x-auto">
            {[
              {
                id: 'recommendations',
                label: 'Recommendations',
                icon: Sparkles,
                badge: recs.twoWay.length + recs.threeWay.length + recs.oneWay.length
              },
              {
                id: 'requests',
                label: 'Requests',
                icon: Inbox,
                badge: incomingPendingCount > 0 ? incomingPendingCount : null,
                badgeColor: 'bg-rose-500 text-white'
              },
              {
                id: 'exchanges',
                label: 'Exchanges',
                icon: Calendar,
                badge: linedUpExchanges.length > 0 ? linedUpExchanges.length : null
              },
              { id: 'skills', label: 'My Skills', icon: BookOpen },
              { id: 'learning', label: 'Learning Goals', icon: Target },
              { id: 'safety', label: 'Safety & Limits', icon: ShieldAlert }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                    active ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                        item.badgeColor
                          ? item.badgeColor
                          : active
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Request Quota */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
              <span>Request Quota</span>
              <span>
                {outgoingPendingCount}/{MAX_ACTIVE_REQUESTS}
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  outgoingPendingCount >= MAX_ACTIVE_REQUESTS ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, (outgoingPendingCount / MAX_ACTIVE_REQUESTS) * 100)}%` }}
              />
            </div>
          </div>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* CURRENT BARTER PARTNER (Prominent workspace card) */}
          {activePartnerExchange && (
            <section className="bg-white rounded-2xl border border-indigo-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 bg-indigo-50/70 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-600 text-white">
                    Current Barter Partner
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {activePartnerExchange.participants.map((id) => userById[id]?.name).join(' ↔ ')}
                  </span>
                </div>
                <button
                  onClick={() => setRateTarget(activePartnerExchange)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition"
                >
                  Complete & Rate
                </button>
              </div>

              <div className="p-5 space-y-4">
                {/* Who teaches what to whom */}
                <div className="flex flex-wrap gap-2">
                  {activePartnerExchange.edges.map((e, i) => (
                    <div
                      key={i}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 flex items-center gap-1.5"
                    >
                      <span className="font-semibold text-slate-900">{userById[e.from]?.name}</span>
                      <span className="text-slate-400">teaches</span>
                      <span className="font-bold text-indigo-700">{e.skill}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-semibold text-slate-900">{userById[e.to]?.name}</span>
                    </div>
                  ))}
                </div>

                {/* 5 Interactive Tool Tabs */}
                <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
                  {[
                    { id: 'meet', label: 'Meet', icon: Video },
                    { id: 'homework', label: 'Homework', icon: ClipboardList },
                    { id: 'test', label: 'Test', icon: FlaskConical },
                    { id: 'accountability', label: 'Accountability', icon: Flame },
                    { id: 'chat', label: 'Chat', icon: MessageSquare }
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setPartnerTool(t.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                          partnerTool === t.id
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {t.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tool 1: Meet */}
                {partnerTool === 'meet' && (
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={meetLinkInput}
                        onChange={(e) => setMeetLinkInput(e.target.value)}
                        placeholder="https://meet.google.com/..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        onClick={handleSaveMeetLink}
                        className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                      >
                        Save Link
                      </button>
                      <a
                        href={activePartnerExchange.meetLink || 'https://meet.google.com/new'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                      >
                        <Video className="w-3.5 h-3.5" /> Launch Google Meet
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}

                {/* Tool 2: Homework */}
                {partnerTool === 'homework' && (
                  <div className="space-y-3">
                    <form onSubmit={handleAddHomework} className="flex gap-2">
                      <input
                        type="text"
                        value={hwInput}
                        onChange={(e) => setHwInput(e.target.value)}
                        placeholder="Assign a homework task to your partner..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                      >
                        Assign
                      </button>
                    </form>
                    <div className="space-y-2">
                      {(activePartnerExchange.homework || []).length === 0 ? (
                        <p className="text-xs text-slate-500">No homework assigned yet.</p>
                      ) : (
                        activePartnerExchange.homework.map((hw) => (
                          <label
                            key={hw.id}
                            className="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={hw.done}
                              onChange={() => handleToggleHomework(hw.id)}
                              className="mt-0.5 accent-indigo-600"
                            />
                            <div className="flex-1 text-xs">
                              <span className={hw.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}>
                                {hw.title}
                              </span>
                              <div className="text-[11px] text-slate-500">
                                Assigned by {userById[hw.assignedBy]?.name}
                              </div>
                            </div>
                          </label>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Tool 3: Test */}
                {partnerTool === 'test' && (
                  <div className="space-y-3">
                    <form onSubmit={handleAddTest} className="flex gap-2">
                      <input
                        type="text"
                        value={testInput}
                        onChange={(e) => setTestInput(e.target.value)}
                        placeholder="Post a quick quiz or challenge prompt..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold"
                      >
                        Post Test
                      </button>
                    </form>
                    <div className="space-y-2">
                      {(activePartnerExchange.tests || []).length === 0 ? (
                        <p className="text-xs text-slate-500">No tests posted yet.</p>
                      ) : (
                        activePartnerExchange.tests.map((t) => (
                          <div
                            key={t.id}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50"
                          >
                            <div className="text-xs">
                              <div className="font-medium text-slate-800">{t.prompt}</div>
                              <div className="text-[11px] text-slate-500">
                                Posted by {userById[t.postedBy]?.name}
                              </div>
                            </div>
                            <button
                              onClick={() => handleToggleTest(t.id)}
                              className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                                t.passed
                                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                  : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              {t.passed ? 'Passed ✓' : 'Mark Passed'}
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Tool 4: Accountability */}
                {partnerTool === 'accountability' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-amber-500" /> Shared Accountability Streak
                      </span>
                      <span className="text-lg font-extrabold text-amber-600">
                        {activePartnerExchange.accountability?.streak || 0} days
                      </span>
                    </div>
                    <form onSubmit={handleAddCheckIn} className="flex gap-2">
                      <input
                        type="text"
                        value={checkInInput}
                        onChange={(e) => setCheckInInput(e.target.value)}
                        placeholder="Log today's progress check-in..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold"
                      >
                        Check In
                      </button>
                    </form>
                    <div className="space-y-1.5">
                      {(activePartnerExchange.accountability?.logs || []).map((log) => (
                        <div
                          key={log.id}
                          className="text-xs flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                        >
                          <span>
                            <strong>{userById[log.userId]?.name}:</strong> {log.note}
                          </span>
                          <span className="text-slate-400">{log.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tool 5: Chat */}
                {partnerTool === 'chat' && (
                  <div className="space-y-3">
                    <div className="max-h-48 overflow-y-auto space-y-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                      {(activePartnerExchange.messages || []).length === 0 ? (
                        <p className="text-xs text-slate-500 text-center py-4">
                          No messages yet. Say hi without needing a video call!
                        </p>
                      ) : (
                        activePartnerExchange.messages.map((m) => {
                          const mine = m.senderId === currentUser.id;
                          return (
                            <div
                              key={m.id}
                              className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`max-w-[80%] px-3 py-2 rounded-xl text-xs ${
                                  mine
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-white border border-slate-200 text-slate-800'
                                }`}
                              >
                                {!mine && (
                                  <div className="text-[10px] font-bold text-indigo-600 mb-0.5">
                                    {userById[m.senderId]?.name}
                                  </div>
                                )}
                                {m.text}
                              </div>
                              <span className="text-[10px] text-slate-400 mt-0.5">{m.time}</span>
                            </div>
                          );
                        })
                      )}
                    </div>
                    <form onSubmit={handleSendChat} className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Send className="w-3.5 h-3.5" /> Send
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ==================== TAB: RECOMMENDATIONS ==================== */}
          {activeTab === 'recommendations' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h1 className="text-xl font-bold text-slate-900">Recommendations</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  People who want to learn what you teach — prioritizing direct 2-way swaps and 3-way cycles.
                </p>
              </div>

              {[...recs.twoWay, ...recs.threeWay, ...recs.oneWay].length === 0 ? (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
                  <Sparkles className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700">
                    No recommendations right now
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Add more skills under &quot;My Skills&quot; and &quot;Learning Goals&quot; to find partners.
                  </p>
                </div>
              ) : (
                [...recs.twoWay, ...recs.threeWay, ...recs.oneWay].map((rec) => {
                  const other = rec.participants.find((p) => p.id !== currentUser.id);
                  const dup = isDuplicateRequest(rec.signature);
                  return (
                    <div
                      key={rec.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                              rec.type === '2-way'
                                ? 'bg-emerald-100 text-emerald-800'
                                : rec.type === '3-way'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-sky-100 text-sky-800'
                            }`}
                          >
                            {rec.type === '2-way'
                              ? 'Direct 2-Way'
                              : rec.type === '3-way'
                              ? '3-Way Cycle'
                              : 'Wants Your Skill'}
                          </span>
                          <span className="font-bold text-sm text-slate-900">
                            {rec.participants.map((p) => p.name).join(' ↔ ')}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {rec.edges.map((e, i) => (
                          <div
                            key={i}
                            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 flex items-center gap-1.5"
                          >
                            <span className="font-semibold">{userById[e.from]?.name}</span>
                            <span className="text-slate-400">teaches</span>
                            <span className="font-bold text-indigo-700">{e.skill}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            <span className="font-semibold">{userById[e.to]?.name}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setReportTarget(other)}
                            className="text-xs text-slate-500 hover:text-amber-600 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-amber-50"
                          >
                            <Flag className="w-3.5 h-3.5" /> Report
                          </button>
                          <button
                            onClick={() => handleBlock(other.id)}
                            className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-rose-50"
                          >
                            <Ban className="w-3.5 h-3.5" /> Block
                          </button>
                        </div>
                        <button
                          disabled={dup}
                          onClick={() => handleSendRequest(rec)}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                            dup
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          {dup ? 'Request Sent' : 'Send Request'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ==================== TAB: REQUESTS ==================== */}
          {activeTab === 'requests' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h1 className="text-xl font-bold text-slate-900">Requests</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Incoming and outgoing barter invitations.
                </p>
              </div>
              {myRequests.length === 0 ? (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                  No requests yet. Send one from Recommendations!
                </div>
              ) : (
                myRequests.map((req) => {
                  const incoming = req.toId === currentUser.id;
                  return (
                    <div
                      key={req.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {incoming ? 'Incoming' : 'Outgoing'}
                          </span>
                          <span className="text-xs font-semibold text-indigo-700 capitalize">
                            {req.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {req.edges.map((e, i) => (
                            <span
                              key={i}
                              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1"
                            >
                              {userById[e.from]?.name} → <strong>{e.skill}</strong> →{' '}
                              {userById[e.to]?.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      {req.status === 'pending' && (
                        <div className="flex items-center gap-2 shrink-0">
                          {incoming ? (
                            <>
                              <button
                                onClick={() => handleRequestAction(req, 'decline')}
                                className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50"
                              >
                                Decline
                              </button>
                              <button
                                onClick={() => handleRequestAction(req, 'accept')}
                                className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                              >
                                Accept
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleRequestAction(req, 'cancel')}
                              className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-100"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ==================== TAB: EXCHANGES ==================== */}
          {activeTab === 'exchanges' && (
            <div className="space-y-6">
              {/* Lined Up */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Lined Up</h2>
                {linedUpExchanges.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                    No active exchanges lined up yet. Accept a request to start!
                  </div>
                ) : (
                  linedUpExchanges.map((ex) => (
                    <div
                      key={ex.id}
                      className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-slate-900">
                          {ex.participants.map((id) => userById[id]?.name).join(' ↔ ')}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {ex.edges.map((e, i) => (
                            <span
                              key={i}
                              className="text-xs bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-0.5 text-emerald-800"
                            >
                              {userById[e.from]?.name} teaches {e.skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => setRateTarget(ex)}
                        className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                      >
                        Complete & Rate
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* History */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900">History</h2>
                {historyExchanges.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                    No completed exchanges yet.
                  </div>
                ) : (
                  historyExchanges.map((ex) => (
                    <div
                      key={ex.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-slate-900">
                          {ex.participants.map((id) => userById[id]?.name).join(' ↔ ')}
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          Completed
                        </span>
                      </div>
                      {Object.entries(ex.ratings || {}).map(([uid, r]) => (
                        <div key={uid} className="text-xs text-slate-600 flex items-center gap-2">
                          <span className="font-semibold text-slate-800">{userById[uid]?.name}:</span>
                          <span className="text-amber-500">{'★'.repeat(r.stars)}</span>
                          <span className="italic">&quot;{r.note}&quot;</span>
                        </div>
                      ))}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB: MY SKILLS ==================== */}
          {activeTab === 'skills' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h1 className="text-xl font-bold text-slate-900">My Skills (Can Teach)</h1>
              <div className="space-y-2">
                {currentUser.offered.map((s) => (
                  <div
                    key={s.skill}
                    className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{s.skill}</span>
                      <LevelBadge level={s.level} />
                    </div>
                    <button
                      onClick={() => handleRemoveSkill('offered', s.skill)}
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add a skill you can teach..."
                  value={newTeachSkill.skill}
                  onChange={(e) => setNewTeachSkill({ ...newTeachSkill, skill: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <select
                  value={newTeachSkill.level}
                  onChange={(e) => setNewTeachSkill({ ...newTeachSkill, level: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {LEVELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleAddSkill('offered')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-sm"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {/* ==================== TAB: LEARNING GOALS ==================== */}
          {activeTab === 'learning' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h1 className="text-xl font-bold text-slate-900">Learning Goals (Want to Learn)</h1>
              <div className="space-y-2">
                {currentUser.wanted.map((s) => (
                  <div
                    key={s.skill}
                    className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{s.skill}</span>
                      <LevelBadge level={s.level} />
                    </div>
                    <button
                      onClick={() => handleRemoveSkill('wanted', s.skill)}
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add a skill you want to learn..."
                  value={newLearnSkill.skill}
                  onChange={(e) => setNewLearnSkill({ ...newLearnSkill, skill: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <select
                  value={newLearnSkill.level}
                  onChange={(e) => setNewLearnSkill({ ...newLearnSkill, level: e.target.value })}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {LEVELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleAddSkill('wanted')}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-sm"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {/* ==================== TAB: SAFETY & LIMITS ==================== */}
          {activeTab === 'safety' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h1 className="text-xl font-bold text-slate-900">Safety & Limits</h1>
                <p className="text-sm text-slate-500 mt-1">
                  Active request quota: <strong>{outgoingPendingCount}/{MAX_ACTIVE_REQUESTS}</strong> • Duplicate suppression: <strong>Active</strong>
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h2 className="font-bold text-slate-900">Blocked Users ({myBlockedIds.length})</h2>
                {myBlockedIds.length === 0 ? (
                  <p className="text-xs text-slate-500">No blocked users.</p>
                ) : (
                  myBlockedIds.map((id) => (
                    <div
                      key={id}
                      className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2"
                    >
                      <span className="text-sm font-semibold">{userById[id]?.name}</span>
                      <button
                        onClick={() => handleUnblock(id)}
                        className="text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Unblock
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h2 className="font-bold text-slate-900">Reports ({state.reports.length})</h2>
                {state.reports.length === 0 ? (
                  <p className="text-xs text-slate-500">No reports submitted.</p>
                ) : (
                  state.reports.map((r) => (
                    <div
                      key={r.id}
                      className="text-xs bg-amber-50 border border-amber-200 rounded-xl p-3"
                    >
                      <strong>
                        {userById[r.reporterId]?.name} reported {userById[r.targetId]?.name}:
                      </strong>{' '}
                      {r.reason} {r.details && `— ${r.details}`}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500">
          <span>SkillSwap — Trade skills, not money</span>
          <button
            onClick={handleResetDemo}
            className="flex items-center gap-1 hover:text-slate-900 font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo
          </button>
        </div>
      </footer>

      {/* Rating Modal */}
      {rateTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitRating}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4"
          >
            <h3 className="font-bold text-lg text-slate-900">Complete & Rate Exchange</h3>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setRateForm({ ...rateForm, stars: n })}
                  className={`p-2 rounded-xl border ${
                    rateForm.stars >= n
                      ? 'bg-amber-50 border-amber-300 text-amber-500'
                      : 'border-slate-200 text-slate-300'
                  }`}
                >
                  <Star className={`w-5 h-5 ${rateForm.stars >= n ? 'fill-amber-400' : ''}`} />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              placeholder="How was the barter?"
              value={rateForm.note}
              onChange={(e) => setRateForm({ ...rateForm, note: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRateTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Report Modal */}
      {reportTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitReport}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4"
          >
            <h3 className="font-bold text-lg text-slate-900">Report {reportTarget.name}</h3>
            <select
              value={reportForm.reason}
              onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {REPORT_REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <textarea
              rows={3}
              placeholder="Details (optional)"
              value={reportForm.details}
              onChange={(e) => setReportForm({ ...reportForm, details: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-600 text-white text-sm font-semibold"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}