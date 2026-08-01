(() => {
  "use strict";

  const ICONS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    chart: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    brush: '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'
  };

  const SUBJECTS = ["语文", "数学", "英语", "科学", "道法", "体育", "音乐", "美术", "书法", "劳动", "班会", "社团", "作业辅导", "周总结"];
  const SUBJECT_COLORS = {
    "语文": ["#1f5fae", "#e7f0fb"],
    "数学": ["#b4531c", "#fbeede"],
    "英语": ["#0e8573", "#e1f2ee"],
    "科学": ["#3a7a3a", "#e8f3e8"],
    "道法": ["#7a4aa0", "#f1eaf7"],
    "体育": ["#c04343", "#fbeaea"],
    "音乐": ["#a24a7e", "#f8eaf2"],
    "美术": ["#b9791f", "#fbf0dd"],
    "书法": ["#5b6770", "#eef1f4"],
    "劳动": ["#55709a", "#eaf0f7"],
    "班会": ["#2f6fbf", "#e7f0fb"],
    "社团": ["#6d5bb8", "#eeeaf9"],
    "作业辅导": ["#2f9e5f", "#e6f4ec"],
    "周总结": ["#0e8573", "#e1f2ee"]
  };
  const WEEKDAYS = ["周一", "周二", "周三", "周四", "周五"];
  const STORAGE_KEY = "teacher-workbench-v2";
  const GRADE_SUBJECTS = ["语文", "数学", "英语", "科学", "道法"];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const round1 = (n) => Math.round(n * 10) / 10;

  const NAME_POOL = [
    "王浩然", "张诗涵", "赵子轩", "李雨桐", "刘思源", "陈思远", "杨欣怡", "周明哲", "孙若涵", "吴俊杰",
    "郑正萱", "邓博文", "袁思雨", "段文博", "许诺言", "程天佑", "石宁", "冯天宇", "于菲", "陆怡然",
    "杜文博", "刘畅", "罗子涵", "沈梦瑶", "宋梓轩", "方子墨", "贾子豪", "唐婉婷", "韩雨晨", "曹嘉怡",
    "何明轩", "魏子涵", "苏雅琪", "高俊熙", "马晓彤", "谢宇航", "邹语桐", "许文昊", "郭芷萱", "林一诺",
    "董思彤", "梁博", "蒋雨欣", "谭嘉俊", "崔雅静",
    "邱梦洁", "曾子墨", "夏雨桐", "彭浩然", "沈欣妍",
    "贺俊宇", "叶思彤", "秦朗", "白若曦", "孔祥瑞",
    "段嘉懿", "严子涵", "莫紫萱", "康博文", "乔一帆"
  ];
  const FATHER_GIVEN = ["建国", "志强", "建军", "海涛", "永强", "国栋", "立军", "伟", "鹏飞", "俊杰", "振华", "海峰", "文斌", "志明", "建华", "晓东", "国庆", "永刚", "军", "明"];
  const MOTHER_SURNAMES = ["刘", "李", "王", "张", "陈", "杨", "赵", "孙", "周", "吴", "徐", "马", "朱", "胡", "郭", "何", "高", "林", "罗", "郑"];
  const MOTHER_GIVEN = ["晓梅", "丽娟", "秀英", "敏", "静", "芳", "华", "萍", "红", "英", "春燕", "海燕", "雪", "婷", "丹", "娜", "丽", "玲", "娟", "慧"];
  const DISTRICTS = ["小店区学府街", "迎泽区解放路", "杏花岭区三墙路", "万柏林区长风街", "尖草坪区和平路", "晋源区晋祠路"];
  const PHONE_PREFIX = ["138", "139", "136", "137", "135"];
  const ROLE_COLORS = ["#2f6fbf", "#0e8573", "#c04343", "#3a7a3a", "#b9791f", "#7a4aa0", "#a24a7e", "#55709a"];

  const NOTICE_TEMPLATES = {
    homework: { label: "作业提醒", text: "【作业提醒】各位家长好，今天的作业是：{作业内容}。请提醒孩子按时完成，完成后请家长检查并签名。感谢配合！" },
    meeting: { label: "家长会通知", text: "【家长会通知】尊敬的家长：本班将于{时间}在{地点}召开家长会，请准时参加。如不能到会，请提前与班主任联系。谢谢！" },
    safety: { label: "安全提醒", text: "【安全提醒】请家长关注孩子上下学安全，提醒孩子遵守交通规则，不闯红灯、不乘坐无证车辆，放学后及时回家。" },
    open: { label: "开学通知", text: "【开学通知】新学期将于{日期}报到，请提醒孩子带齐学习用品，穿校服按时到校。报到当天请家长保持电话畅通。" }
  };

  function buildDemo() {
    const students = NAME_POOL.map((name, i) => {
      const surname = name.slice(0, 1);
      const gender = i % 3 === 2 ? "女" : "男";
      const month = (i % 12) + 1;
      const day = (i % 27) + 1;
      const year = i % 2 === 0 ? 2020 : 2019;
      return {
        id: i + 1,
        no: i + 1,
        name,
        gender,
        birth: `${year}-${pad(month)}-${pad(day)}`,
        leader: (i + 1) % 7 === 0,
        father: surname + FATHER_GIVEN[i % FATHER_GIVEN.length],
        mother: MOTHER_SURNAMES[i % MOTHER_SURNAMES.length] + MOTHER_GIVEN[i % MOTHER_GIVEN.length],
        fPhone: PHONE_PREFIX[i % 5] + String(88000000 + i * 1377).slice(-8),
        mPhone: PHONE_PREFIX[(i + 2) % 5] + String(88000000 + i * 2461).slice(-8),
        address: `${DISTRICTS[i % DISTRICTS.length]}${(i % 9) + 2}号院${(i % 7) + 1}号楼`,
        note: ""
      };
    });

    const cols = 6;
    const assignments = {};
    students.forEach((s, i) => {
      const row = Math.floor(i / cols) + 1;
      const col = (i % cols) + 1;
      assignments[`${row}-${col}`] = s.id;
    });

    const periodDefs = [
      { time: "07:50-08:10", name: "早读" },
      { time: "08:20-09:00", name: "第1节" },
      { time: "09:10-09:50", name: "第2节" },
      { time: "09:50-10:20", name: "大课间" },
      { time: "10:30-11:10", name: "第3节" },
      { time: "11:20-12:00", name: "第4节" },
      { time: "12:00-13:50", name: "午休" },
      { time: "14:00-14:40", name: "第5节" },
      { time: "14:50-15:30", name: "第6节" },
      { time: "15:40-16:20", name: "第7节" },
      { time: "16:30-17:10", name: "课后服务" }
    ];
    const timetableGrid = {
      "周一": ["语文", "语文", "数学", "大课间", "英语", "科学", "午休", "体育", "音乐", "道法", "作业辅导"],
      "周二": ["英语", "数学", "语文", "大课间", "体育", "美术", "午休", "道法", "科学", "劳动", "社团"],
      "周三": ["语文", "语文", "英语", "大课间", "数学", "体育", "午休", "音乐", "科学", "班会", "作业辅导"],
      "周四": ["英语", "数学", "语文", "大课间", "科学", "道法", "午休", "美术", "体育", "书法", "社团"],
      "周五": ["语文", "语文", "数学", "大课间", "英语", "音乐", "午休", "科学", "劳动", "班队会", "周总结"]
    };

    const duty = [
      { day: "周一", leader: "王浩然", members: ["张诗涵", "赵子轩", "李雨桐", "刘思源"], tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": true, "关门窗": false } },
      { day: "周二", leader: "陈思远", members: ["杨欣怡", "周明哲", "孙若涵", "吴俊杰"], tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": false, "关门窗": false } },
      { day: "周三", leader: "郑正萱", members: ["邓博文", "袁思雨", "段文博", "许诺言"], tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": false, "关门窗": false } },
      { day: "周四", leader: "程天佑", members: ["石宁", "冯天宇", "于菲", "陆怡然"], tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": false, "关门窗": false } },
      { day: "周五", leader: "杜文博", members: ["刘畅", "罗子涵", "沈梦瑶", "宋梓轩"], tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": false, "关门窗": false } }
    ];

    return {
      version: 2,
      gradeSubjects: GRADE_SUBJECTS,
      classInfo: { school: "阳光小学", className: "一年级（3）班", headTeacher: "王老师", year: "2026-2027 学年" },
      students,
      seats: { rows: 10, cols: 6, assignments },
      timetable: { periods: periodDefs, grid: timetableGrid },
      duty,
      homework: {
        rows: [
          { subject: "语文", time: "早读前", leader: "张诗涵", missing: ["贾子豪", "唐婉婷"] },
          { subject: "数学", time: "第1节课前", leader: "王浩然", missing: ["郭芷萱"] },
          { subject: "英语", time: "早读前", leader: "李雨桐", missing: ["韩雨晨", "曹嘉怡", "魏子涵"] },
          { subject: "科学", time: "第2节课前", leader: "赵子轩", missing: ["梁博"] },
          { subject: "书法", time: "周五放学前", leader: "刘思源", missing: [] }
        ]
      },
      homeworkAssignments: [
        { id: uid(), subject: "语文", content: "第3单元生字词抄写并听写", assignDate: "2026-07-28", dueDate: "2026-07-29", submitted: 58, total: 60 },
        { id: uid(), subject: "数学", content: "练习册第12页", assignDate: "2026-07-28", dueDate: "2026-07-29", submitted: 59, total: 60 },
        { id: uid(), subject: "英语", content: "朗读课文并录音", assignDate: "2026-07-29", dueDate: "2026-07-30", submitted: 57, total: 60 }
      ],
      attendance: {
        today: { date: todayKey(), present: 59, leave: 1, late: 0 },
        records: [
          { date: "2026-07-27", present: 59, leave: 1, late: 0 },
          { date: "2026-07-26", present: 60, leave: 0, late: 0 },
          { date: "2026-07-25", present: 58, leave: 2, late: 0 },
          { date: "2026-07-24", present: 59, leave: 0, late: 1 },
          { date: "2026-07-23", present: 60, leave: 0, late: 0 }
        ],
        leaves: [
          { id: uid(), student: "唐婉婷", reason: "感冒发烧", period: "8月31日 全天", status: "已批准" },
          { id: uid(), student: "贾子豪", reason: "家中有事", period: "8月31日 上午", status: "已批准" },
          { id: uid(), student: "梁博", reason: "疫苗接种", period: "9月2日 下午", status: "待确认" }
        ]
      },
      violations: [
        { id: uid(), date: "2026-07-28", student: "赵子轩", type: "课堂说话", note: "课堂随意讲话，已提醒" },
        { id: uid(), date: "2026-07-27", student: "邓博文", type: "未交作业", note: "数学作业未交" },
        { id: uid(), date: "2026-07-26", student: "吴俊杰", type: "课间追逐", note: "课间在走廊追逐打闹" },
        { id: uid(), date: "2026-07-25", student: "赵子轩", type: "课堂说话", note: "再次提醒" }
      ],
      talks: [
        { id: uid(), date: "2026-07-29", student: "张诗涵", theme: "学习状态", content: "近期作业完成认真，鼓励继续保持" },
        { id: uid(), date: "2026-07-28", student: "邓博文", theme: "作业问题", content: "了解未交原因，约定先完成作业" },
        { id: uid(), date: "2026-07-26", student: "赵子轩", theme: "纪律问题", content: "约定课堂行为规则" }
      ],
      works: [
        { id: uid(), date: "2026-07-30", type: "家长会", content: "召开新学期家长会，布置开学事项" },
        { id: uid(), date: "2026-07-28", type: "安全提醒", content: "发布上下学安全提醒" },
        { id: uid(), date: "2026-07-25", type: "班级事务", content: "完成值日表初稿" }
      ],
      grades: {
        exam: "期中测评 · 2026年11月",
        rows: [
          { name: "王浩然", scores: { "语文": 96, "数学": 98, "英语": 92, "科学": 94, "道法": 97 } },
          { name: "张诗涵", scores: { "语文": 94, "数学": 96, "英语": 95, "科学": 90, "道法": 93 } },
          { name: "赵子轩", scores: { "语文": 88, "数学": 92, "英语": 85, "科学": 89, "道法": 90 } },
          { name: "李雨桐", scores: { "语文": 92, "数学": 95, "英语": 90, "科学": 88, "道法": 94 } },
          { name: "刘思源", scores: { "语文": 85, "数学": 88, "英语": 82, "科学": 86, "道法": 89 } },
          { name: "陈思远", scores: { "语文": 90, "数学": 91, "英语": 88, "科学": 93, "道法": 92 } },
          { name: "杨欣怡", scores: { "语文": 95, "数学": 97, "英语": 94, "科学": 96, "道法": 95 } },
          { name: "周明哲", scores: { "语文": 82, "数学": 86, "英语": 79, "科学": 84, "道法": 88 } },
          { name: "孙若涵", scores: { "语文": 93, "数学": 94, "英语": 91, "科学": 92, "道法": 96 } },
          { name: "吴俊杰", scores: { "语文": 76, "数学": 80, "英语": 72, "科学": 78, "道法": 83 } },
          { name: "郑正萱", scores: { "语文": 89, "数学": 87, "英语": 90, "科学": 85, "道法": 91 } },
          { name: "邓博文", scores: { "语文": 68, "数学": 72, "英语": 65, "科学": 70, "道法": 74 } },
          { name: "袁思雨", scores: { "语文": 91, "数学": 93, "英语": 89, "科学": 95, "道法": 90 } },
          { name: "段文博", scores: { "语文": 84, "数学": 82, "英语": 86, "科学": 88, "道法": 85 } },
          { name: "许诺言", scores: { "语文": 78, "数学": 85, "英语": 80, "科学": 76, "道法": 82 } }
        ]
      },
      committee: [
        { role: "班长", name: "王浩然", phone: "138****6888", duty: "全面协调班级事务，协助班主任开展工作", color: "#2f6fbf" },
        { role: "学习委员", name: "张诗涵", phone: "139****6699", duty: "协助班长，组织晨读与作业收交，反馈学习情况", color: "#0e8573" },
        { role: "纪律委员", name: "赵子轩", phone: "137****2211", duty: "课堂纪律记录，违纪情况登记与提醒", color: "#c04343" },
        { role: "卫生委员", name: "李雨桐", phone: "136****7788", duty: "值日安排与卫生检查，督促保洁落实", color: "#3a7a3a" },
        { role: "体育委员", name: "刘思源", phone: "135****9900", duty: "组织文体活动，运动会报名与整队", color: "#b9791f" },
        { role: "宣传委员", name: "陈思远", phone: "138****1122", duty: "黑板报与文化角设计更新", color: "#7a4aa0" },
        { role: "生活委员", name: "杨欣怡", phone: "139****3344", duty: "班费管理、物品采购与保管", color: "#a24a7e" },
        { role: "心理委员", name: "周明哲", phone: "136****5566", duty: "关注同学心理状态，及时向老师反馈", color: "#55709a" }
      ],
      notices: [
        { id: uid(), title: "开学注册及作息安排", type: "通知", date: "2026-08-28", content: "8月31日8:30报到注册，请携带户口本复印件、疫苗接种证明，并领取新课本。", published: true },
        { id: uid(), title: "新学期家长会", type: "会议", date: "2026-09-04", content: "9月4日（周五）16:00 在一年级（3）班教室召开新学期家长会，请家长准时参加。", published: false },
        { id: uid(), title: "上下学安全提醒", type: "安全", date: "2026-08-25", content: "请家长提醒孩子上下学注意交通安全，不乘坐无证车辆，不在路上逗留。", published: true },
        { id: uid(), title: "课后服务意向统计", type: "事务", date: "2026-08-22", content: "请需要参加课后服务的学生家长于本周五前在班级群接龙报名。", published: true }
      ],
      todos: [
        { id: uid(), text: "整理新生报到名单", done: false },
        { id: uid(), text: "排座位预案初稿", done: false },
        { id: uid(), text: "家长会 PPT 大纲", done: true },
        { id: uid(), text: "值日表初稿张贴", done: false },
        { id: uid(), text: "教室文化墙布置", done: false }
      ],
      memos: [
        { id: uid(), text: "联系张诗涵家长确认班服尺码", done: false },
        { id: uid(), text: "统计课后服务名单", done: true },
        { id: uid(), text: "准备开学第一课课件", done: false }
      ]
    };
  }

  function buildBlank() {
    const periodDefs = [
      { time: "07:50-08:10", name: "早读" },
      { time: "08:20-09:00", name: "第1节" },
      { time: "09:10-09:50", name: "第2节" },
      { time: "09:50-10:20", name: "大课间" },
      { time: "10:30-11:10", name: "第3节" },
      { time: "11:20-12:00", name: "第4节" },
      { time: "12:00-13:50", name: "午休" },
      { time: "14:00-14:40", name: "第5节" },
      { time: "14:50-15:30", name: "第6节" },
      { time: "15:40-16:20", name: "第7节" },
      { time: "16:30-17:10", name: "课后服务" }
    ];
    const timetableGrid = {};
    WEEKDAYS.forEach((d) => {
      timetableGrid[d] = periodDefs.map((p) => (p.name === "大课间" || p.name === "午休" ? p.name : "—"));
    });
    const duty = WEEKDAYS.map((day) => ({
      day,
      leader: "",
      members: [],
      tasks: { "扫地": false, "拖地": false, "擦黑板": false, "摆桌椅": false, "关门窗": false }
    }));
    const roleDefs = [
      ["班长", "#2f6fbf"], ["学习委员", "#0e8573"], ["纪律委员", "#c04343"], ["卫生委员", "#3a7a3a"],
      ["体育委员", "#b9791f"], ["宣传委员", "#7a4aa0"], ["生活委员", "#a24a7e"], ["心理委员", "#55709a"]
    ];
    return {
      version: 2,
      gradeSubjects: GRADE_SUBJECTS,
      classInfo: { school: "", className: "一年级（1）班", headTeacher: "", year: "2026-2027 学年" },
      students: [],
      seats: { rows: 10, cols: 6, assignments: {} },
      timetable: { periods: periodDefs, grid: timetableGrid },
      duty,
      homework: { rows: [] },
      homeworkAssignments: [],
      violations: [],
      talks: [],
      works: [],
      attendance: {
        today: { date: todayKey(), present: 0, leave: 0, late: 0 },
        records: [],
        leaves: []
      },
      grades: { exam: "期中测评", rows: [] },
      committee: roleDefs.map(([role, color]) => ({ role, name: "", phone: "", duty: "", color })),
      notices: [],
      todos: [],
      memos: []
    };
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.students)) {
          parsed.gradeSubjects = parsed.gradeSubjects || [...GRADE_SUBJECTS];
          parsed.homeworkAssignments = parsed.homeworkAssignments || [];
          parsed.violations = parsed.violations || [];
          parsed.talks = parsed.talks || [];
          parsed.works = parsed.works || [];
          return parsed;
        }
      }
    } catch (e) { /* fall through to demo */ }
    return buildBlank();
  }

  let state = loadState();
  let activeTab = "home";
  let searchQuery = "";
  const selectedIds = new Set();
  let rosterImportMode = "append";
  let talkFilter = "";

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* storage may be unavailable */ }
  }

  function toast(msg, type = "") {
    const root = $("#toastRoot");
    const el = document.createElement("div");
    el.className = `toast ${type}`.trim();
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  function confirmDialog(message, onOk, okLabel = "确定") {
    pendingConfirm = onOk;
    openModal(modalShell("确认操作", `<div style="font-size:14px;line-height:1.6">${esc(message)}</div>`, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn danger" data-action="confirm-ok">${esc(okLabel)}</button>
    `), 420);
  }

  function fillIcons() {
    $$("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.dataset.icon);
    });
  }

  function setTab(tab) {
    activeTab = tab;
    $$(".nav-item").forEach((b) => b.classList.toggle("is-active", b.dataset.tab === tab));
    closeSidebar();
    renderPage();
  }

  function closeSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebarMask").classList.remove("show");
  }

  function studentById(id) {
    return state.students.find((s) => s.id === Number(id));
  }

  function studentByKey(key) {
    return state.students.find((s) => String(s.id) === String(key));
  }

  function studentByName(name) {
    return state.students.find((s) => s.name === name);
  }

  function seatOf(id) {
    for (const key of Object.keys(state.seats.assignments)) {
      if (Number(state.seats.assignments[key]) === Number(id)) return key;
    }
    return null;
  }

  function subjectStyle(subject) {
    const c = SUBJECT_COLORS[subject] || ["#5b6770", "#eef1f4"];
    return `style="background:${c[1]};color:${c[0]}"`;
  }

  function renderPage() {
    const content = $("#content");
    const pages = {
      home: pageHome,
      roster: pageRoster,
      seats: pageSeats,
      timetable: pageTimetable,
      duty: pageDuty,
      homework: pageHomework,
      grades: pageGrades,
      parents: pageParents,
      committee: pageCommittee,
      notices: pageNotices,
      violations: pageViolations,
      talks: pageTalks,
      works: pageWorks,
      leaves: pageLeaves
    };
    content.innerHTML = (pages[activeTab] || pageHome)();
    $("#brandSub").textContent = `${state.classInfo.className} · ${state.classInfo.year}`;
    window.scrollTo(0, 0);
  }

  function pageShell(title, sub, actions, body) {
    return `
      <div class="page-title">
        <div>
          <h2>${esc(title)}</h2>
          <p>${esc(sub)}</p>
        </div>
        <div class="page-actions">${actions || ""}</div>
      </div>
      ${body}
    `;
  }

  function card(title, sub, body, actions) {
    return `
      <section class="card">
        <div class="card-head">
          <h3>${esc(title)}</h3>
          ${sub ? `<span class="sub">${esc(sub)}</span>` : ""}
          ${actions || ""}
        </div>
        <div class="card-body">${body}</div>
      </section>
    `;
  }

  function pageHome() {
    const now = new Date();
    const week = ["日", "一", "二", "三", "四", "五", "六"][now.getDay()];
    const dateLabel = `${now.getMonth() + 1}月${now.getDate()}日`;
    const openDay = new Date(2026, 8, 1);
    const daysLeft = Math.max(0, Math.ceil((openDay - now) / 86400000));
    const inSession = now >= openDay && now < new Date(2027, 1, 28);
    const todoLeft = state.todos.filter((t) => !t.done).length;
    const missingCount = state.homework.rows.reduce((sum, r) => sum + r.missing.length, 0);
    const att = state.attendance.today;
    const openTodos = state.todos.filter((t) => !t.done);
    const recentNotices = state.notices.slice(0, 3);

    const heroStats = `
      <div class="hero-stats">
        <div class="hero-stat"><div class="v">${state.students.length}人</div><div class="k">学生</div></div>
        <div class="hero-stat"><div class="v">${att.present}/${state.students.length}</div><div class="k">今日到校</div></div>
        <div class="hero-stat"><div class="v">${missingCount}人</div><div class="k">作业未交</div></div>
      </div>
    `;

    const todoList = openTodos.length
      ? openTodos.map((t) => `
          <div class="check-row ${t.done ? "done" : ""}">
            <input type="checkbox" data-todo-id="${t.id}" ${t.done ? "checked" : ""}>
            <span class="text">${esc(t.text)}</span>
            <span class="when">今天</span>
          </div>`).join("")
      : `<div class="empty">待办已清空</div>`;

    const prepDone = state.todos.filter((t) => t.done).length;
    const prepPct = state.todos.length ? Math.round(prepDone / state.todos.length * 100) : 0;

    const noticeRows = recentNotices.length
      ? recentNotices.map((n) => `
          <div class="list-row">
            <span class="badge ${n.type === "会议" ? "violet" : n.type === "安全" ? "warn" : "info"}">${esc(n.type)}</span>
            <div class="main">
              <div class="t">${esc(n.title)}</div>
              <div class="d">${esc(n.date)}</div>
            </div>
            <span class="badge ${n.published ? "ok" : "neutral"}">${n.published ? "已发布" : "草稿"}</span>
          </div>`).join("")
      : `<div class="empty">暂无通知</div>`;

    const hwRows = state.homework.rows.map((r) => `
      <div class="list-row">
        <span class="subject-chip" ${subjectStyle(r.subject)}>${esc(r.subject)}</span>
        <div class="main">
          <div class="d">${r.missing.length ? `未交 ${r.missing.length} 人：${esc(r.missing.join("、"))}` : "全部收齐"}</div>
        </div>
        <span class="badge ${r.missing.length ? "warn" : "ok"}">${r.missing.length ? "待跟进" : "已收齐"}</span>
      </div>`).join("");

    const quickLinks = [
      ["seats", "grid", "座位表"], ["timetable", "calendar", "课程表"], ["duty", "clipboard", "值日表"],
      ["homework", "book", "作业考勤"], ["grades", "chart", "成绩分析"], ["parents", "phone", "家长联系"],
      ["committee", "star", "班委分工"], ["notices", "bell", "通知备忘"]
    ].map(([tab, ic, label]) => `
      <button class="btn" data-nav="${tab}">${icon(ic)}${label}</button>`).join("");

    const todayLine = inSession
      ? `第 ${week === "六" || week === "日" ? 0 : 1} 教学周`
      : `距 9 月 1 日开学还有 ${daysLeft} 天`;

    return `
      <div class="hero">
        <div>
          <div class="hero-title">${esc(state.classInfo.headTeacher)}，${dateLabel} · 星期${week}</div>
          <div class="hero-sub">${esc(state.classInfo.className)} · ${todayLine}</div>
        </div>
        ${heroStats}
      </div>

      <div class="stat-grid">
        <div class="stat-card">
          <div class="label">${icon("users")}学生人数</div>
          <div class="value">${state.students.length}<small>人</small></div>
          <div class="note">${state.classInfo.className}</div>
        </div>
        <div class="stat-card">
          <div class="label">${icon("check")}今日考勤</div>
          <div class="value">${att.present}/${state.students.length}<small>到校</small></div>
          <div class="note">请假 ${att.leave} 人 · 迟到 ${att.late} 人</div>
        </div>
        <div class="stat-card">
          <div class="label">${icon("alert")}作业未交</div>
          <div class="value">${missingCount}<small>人</small></div>
          <div class="note">涉及 ${state.homework.rows.filter((r) => r.missing.length).length} 个科目</div>
        </div>
        <div class="stat-card">
          <div class="label">${icon("clipboard")}待办事项</div>
          <div class="value">${todoLeft}<small>项</small></div>
          <div class="note">新学期准备进度 ${prepPct}%</div>
        </div>
      </div>

      <div class="grid cols-2" style="margin-top:14px">
        <div class="stack">
          ${card("今日待办", `${todoLeft} 项未完成`, `
            ${todoList}
            <div class="add-line">
              <input class="input" id="newTodo" placeholder="添加待办">
              <button class="btn primary" data-action="add-todo">${icon("plus")}添加</button>
            </div>
          `)}
          ${card("新学期准备", `${prepPct}%`, `
            <div class="progress-line">
              <span>完成度</span>
              <span class="track"><span class="fill" style="width:${prepPct}%;background:var(--accent)"></span></span>
              <span>${prepPct}%</span>
            </div>
            ${state.todos.map((t) => `
              <div class="check-row ${t.done ? "done" : ""}">
                <input type="checkbox" data-todo-id="${t.id}" ${t.done ? "checked" : ""}>
                <span class="text">${esc(t.text)}</span>
              </div>`).join("")}
          `)}
        </div>
        <div class="stack">
          ${card("最近通知", `${state.notices.length} 条`, noticeRows)}
          ${card("作业与考勤快览", "", hwRows || '<div class="empty">暂无作业检查记录</div>')}
          ${card("常用入口", "", `<div class="legend-line">${quickLinks}</div>`)}
        </div>
      </div>
    `;
  }

  function filteredStudents() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return state.students;
    return state.students.filter((s) =>
      s.name.toLowerCase().includes(q) ||
      String(s.no).includes(q) ||
      s.father.toLowerCase().includes(q) ||
      s.mother.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q)
    );
  }

  function pageRoster() {
    const list = filteredStudents();
    const rows = list.map((s) => {
      const seat = seatOf(s.id);
      return `
        <tr>
          <td><input type="checkbox" data-select-student="${s.id}" ${selectedIds.has(s.id) ? "checked" : ""}></td>
          <td class="num">${s.no}</td>
          <td><button class="name-link" data-student-profile="${s.id}">${esc(s.name)}</button> ${s.leader ? '<span class="badge warn">组长</span>' : ""}</td>
          <td>${s.gender}</td>
          <td>${esc(s.birth)}</td>
          <td>${seat ? seat.replace("-", "排") + "座" : "未安排"}</td>
          <td>${esc(s.fPhone)}</td>
          <td class="num">${s.note ? esc(s.note) : "—"}</td>
          <td>
            <div class="row-actions">
              <button class="mini-btn" data-edit-student="${s.id}" title="编辑">${icon("pencil")}</button>
              <button class="mini-btn danger" data-del-student="${s.id}" title="删除">${icon("trash")}</button>
            </div>
          </td>
        </tr>`;
    }).join("");

    return pageShell(
      "学生花名册",
      `${state.classInfo.className} · 共 ${state.students.length} 人`,
      `<button class="btn primary" data-action="import-roster">${icon("upload")}导入名单</button>
      <button class="btn" data-action="add-student">${icon("plus")}添加学生</button>`,
      `<div class="card">
        <div class="card-head">
          <h3>学生名单</h3>
          <div class="toolbar-group">
            <span class="badge neutral" id="selCount">已选 ${selectedIds.size} 人</span>
            <button class="btn danger" data-action="delete-selected" ${selectedIds.size ? "" : "disabled"}>${icon("trash")}删除所选</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th><input type="checkbox" data-select-all ${list.length && list.every((s) => selectedIds.has(s.id)) ? "checked" : ""}></th>
              <th>学号</th><th>姓名</th><th>性别</th><th>生日</th><th>座位</th><th>家长电话</th><th>备注</th><th>操作</th>
            </tr></thead>
            <tbody>${rows || `<tr><td colspan="9"><div class="empty">没有匹配的学生</div></td></tr>`}</tbody>
          </table>
        </div>
      </div>`
    );
  }

  function pageSeats() {
    const { rows, cols, assignments } = state.seats;
    const left = Math.ceil(cols / 2);
    const right = cols - left;
    const template = right
      ? `repeat(${left}, minmax(var(--seat-min, 72px), 1fr)) var(--aisle-w, 20px) repeat(${right}, minmax(var(--seat-min, 72px), 1fr))`
      : `repeat(${cols}, minmax(var(--seat-min, 72px), 1fr))`;
    let grid = "";
    for (let r = 1; r <= rows; r++) {
      let cells = "";
      for (let c = 1; c <= cols; c++) {
        const sid = assignments[`${r}-${c}`];
        const s = studentByKey(sid);
        cells += s
          ? `<button class="seat draggable" data-seat-key="${r}-${c}" data-edit-seat="${r}-${c}" title="${esc(s.name)}">${esc(s.name)}${s.leader ? '<span class="leader-star">★</span>' : ""}</button>`
          : `<button class="seat empty-seat" data-seat-key="${r}-${c}" data-edit-seat="${r}-${c}">空位</button>`;
        if (right && c === left) cells += `<div class="aisle">过道</div>`;
      }
      grid += `<div class="seat-row" style="grid-template-columns:${template}">${cells}</div>`;
    }

    return pageShell(
      "班级座位表",
      `教室俯视图 · 讲台在前 · ${cols} 列 ${rows} 排 · ${rows * cols} 个座位`,
      `
        <button class="btn" data-action="config-seats">${icon("settings")}设置行列</button>
        <button class="btn" data-action="shuffle-seats">${icon("refresh")}一键排座</button>
        <button class="btn" data-action="reset-seats">${icon("refresh")}恢复默认</button>
      `,
      `<div class="seat-board">
        <div class="podium">讲台</div>
        <div class="seat-legend" style="justify-content:center;margin-bottom:12px">
          <span>${icon("user")}学生座位</span>
          <span style="color:#d99418">★ 组长</span>
          <span>— 过道</span>
          <span>${icon("refresh")}按住座位拖动换位</span>
        </div>
        ${grid}
      </div>`
    );
  }

  function pageTimetable() {
    const { periods, grid } = state.timetable;
    const head = `<tr><th>时间</th>${WEEKDAYS.map((d) => `<th>${d}</th>`).join("")}</tr>`;
    const body = periods.map((p, idx) => {
      const locked = p.name === "大课间" || p.name === "午休";
      const cells = WEEKDAYS.map((d) => {
        const val = grid[d][idx];
        if (locked) return `<td class="cell" style="background:#f6f8fa;color:var(--faint);font-weight:600">${esc(p.name)}</td>`;
        return `<td class="cell" data-edit-subject="${d}-${idx}" title="点击修改">${val && val !== "—" ? `<span class="subject-chip" ${subjectStyle(val)}>${esc(val)}</span>` : "—"}</td>`;
      }).join("");
      return `<tr><td class="time-col" data-edit-period="${idx}" title="点击修改时间"><div class="slot-name">${esc(p.name)}</div><div>${esc(p.time)}</div></td>${cells}</tr>`;
    }).join("");

    const legend = Object.keys(SUBJECT_COLORS).filter((s) => ["语文", "数学", "英语", "科学", "道法", "体育", "音乐", "美术", "书法", "劳动", "班会", "社团"].includes(s))
      .map((s) => `<span class="subject-chip" ${subjectStyle(s)}>${s}</span>`).join("");

    return pageShell(
      "课程表",
      "2026-2027 学年第一学期 · 周一至周五",
      `<button class="btn" data-action="reset-timetable">${icon("refresh")}恢复默认</button>`,
      `
        <div class="card" style="margin-bottom:14px"><div class="card-body legend-line">${legend}</div></div>
        <div class="card">
          <div class="table-wrap tt-wrap">
            <table class="tt-table">
              <thead>${head}</thead>
              <tbody>${body}</tbody>
            </table>
          </div>
        </div>
      `
    );
  }

  function pageDuty() {
    const cards = state.duty.map((d) => {
      const taskLines = Object.entries(d.tasks).map(([task, done]) => `
        <label class="task-line ${done ? "done" : ""}">
          <input type="checkbox" data-task data-day="${esc(d.day)}" data-task-id="${esc(task)}" ${done ? "checked" : ""}>
          <span>${esc(task)}</span>
        </label>`).join("");
      return `
        <div class="card duty-card">
          <div class="card-body">
            <div class="day-head">
              <b>${esc(d.day)}</b>
              <div style="display:flex;align-items:center;gap:8px">
                <span class="badge ${d.leader ? "info" : "neutral"}">${d.leader ? `组长 ${esc(d.leader)}` : "待安排"}</span>
                <button class="mini-btn" data-edit-duty="${esc(d.day)}" title="编辑">${icon("pencil")}</button>
              </div>
            </div>
            <div class="members">
              ${d.members.length ? d.members.map((m) => `<span class="chip">${esc(m)}</span>`).join("") : '<span class="chip">待安排</span>'}
            </div>
            <div style="border-top:1px dashed var(--line);padding-top:8px">${taskLines}</div>
          </div>
        </div>`;
    }).join("");

    return pageShell(
      "值日表",
      "每周一轮 · 组长负责制",
      "",
      `<div class="duty-grid">${cards}</div>
      <div class="card" style="margin-top:14px">
        <div class="card-head"><h3>卫生区域</h3></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>区域</th><th>责任人</th><th>标准</th></tr></thead>
            <tbody>
              <tr><td>教室</td><td>当天值日组</td><td>地面无纸屑，桌椅整齐，黑板擦净</td></tr>
              <tr><td>走廊</td><td>当天值日组</td><td>地面清洁，窗台无灰尘</td></tr>
              <tr><td>卫生区</td><td>周五值日组</td><td>放学后整体清扫并检查</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );
  }

  function pageHomework() {
    const hwRows = state.homework.rows.map((r) => `
      <tr>
        <td><span class="subject-chip" ${subjectStyle(r.subject)}>${esc(r.subject)}</span></td>
        <td>${esc(r.time)}</td>
        <td>${esc(r.leader)}</td>
        <td>${r.missing.length ? r.missing.map((m) => `<span class="chip">${esc(m)}</span>`).join("") : '<span class="badge ok">全部收齐</span>'}</td>
        <td><span class="badge ${r.missing.length ? "warn" : "ok"}">${r.missing.length ? `未交 ${r.missing.length} 人` : "已完成"}</span></td>
      </tr>`).join("");

    const att = state.attendance.today;
    const attCounters = [["present", "到校", att.present, "#2f9e5f"], ["leave", "请假", att.leave, "#b9791f"], ["late", "迟到", att.late, "#c04343"]]
      .map(([key, label, val, color]) => `
        <div class="kpi-box">
          <div class="k">${label}</div>
          <div class="v" style="color:${color}">${val}<small style="font-size:13px;color:var(--muted);font-weight:600"> 人</small></div>
          <div class="row-actions" style="margin-top:8px">
            <button class="mini-btn" data-att="${key}" data-delta="-1">−</button>
            <button class="mini-btn" data-att="${key}" data-delta="1">+</button>
          </div>
        </div>`).join("");

    const records = state.attendance.records.map((r) => `
      <tr><td>${esc(r.date)}</td><td class="num">${r.present}</td><td class="num">${r.leave}</td><td class="num">${r.late}</td><td><span class="badge ${r.leave ? "warn" : "ok"}">${r.leave ? "有请假" : "正常"}</span></td></tr>`).join("");

    const leaves = state.attendance.leaves.map((l) => `
      <div class="list-row">
        <div class="main">
          <div class="t">${esc(l.student)} <span class="badge ${l.status === "已批准" ? "ok" : "warn"}">${esc(l.status)}</span></div>
          <div class="d">${esc(l.reason)} · ${esc(l.period)}</div>
        </div>
      </div>`).join("");

    const assignments = (state.homeworkAssignments || []).map((a) => {
      const pct = a.total ? Math.round(a.submitted / a.total * 100) : 0;
      return `
        <tr>
          <td><span class="subject-chip" ${subjectStyle(a.subject)}>${esc(a.subject)}</span></td>
          <td style="white-space:normal;min-width:180px">${esc(a.content)}</td>
          <td>${esc(a.assignDate || "—")}</td>
          <td>${esc(a.dueDate || "—")}</td>
          <td>
            <div class="progress-line" style="margin:0;min-width:110px">
              <span class="track"><span class="fill" style="width:${pct}%;background:var(--ok)"></span></span>
              <span>${pct}%</span>
            </div>
          </td>
          <td>
            <div class="row-actions">
              <button class="mini-btn" data-edit-assignment="${a.id}" title="录入提交数">${icon("pencil")}</button>
              <button class="mini-btn danger" data-del-assignment="${a.id}" title="删除">${icon("trash")}</button>
            </div>
          </td>
        </tr>`;
    }).join("");

    return pageShell(
      "作业与考勤",
      "每日收交情况 · 考勤记录",
      `<button class="btn primary" data-action="add-homework-assignment">${icon("plus")}布置作业</button>`,
      `<div class="split">
        <div class="stack">
          ${card("作业布置", `${(state.homeworkAssignments || []).length} 项`, `
            <div class="table-wrap">
              <table>
                <thead><tr><th>科目</th><th>内容</th><th>布置</th><th>截止</th><th>提交率</th><th>操作</th></tr></thead>
                <tbody>${assignments || `<tr><td colspan="6"><div class="empty">暂无作业布置</div></td></tr>`}</tbody>
              </table>
            </div>
          `)}
          ${card("作业检查", "未交名单当日跟进", `
            <div class="table-wrap">
              <table>
                <thead><tr><th>科目</th><th>收交时间</th><th>负责人</th><th>未交名单</th><th>状态</th></tr></thead>
                <tbody>${hwRows || `<tr><td colspan="5"><div class="empty">暂无作业检查记录</div></td></tr>`}</tbody>
              </table>
            </div>
          `)}
          ${card("考勤记录", "近 5 天", `
            <div class="table-wrap">
              <table>
                <thead><tr><th>日期</th><th class="num">到校</th><th class="num">请假</th><th class="num">迟到</th><th>状态</th></tr></thead>
                <tbody>${records || `<tr><td colspan="5"><div class="empty">暂无考勤记录</div></td></tr>`}</tbody>
              </table>
            </div>
          `)}
        </div>
        <div class="stack">
          ${card("今日考勤", state.attendance.today.date, `<div class="kpi-inline">${attCounters}</div>`)}
          ${card("请假记录", `${state.attendance.leaves.length} 条`, leaves || `<div class="empty">暂无请假</div>`)}
          ${card("请假流程", "", `
            <div style="display:grid;gap:8px">
              <div class="list-row"><span class="badge info">1</span><span>家长电话告知班主任</span></div>
              <div class="list-row"><span class="badge info">2</span><span>填写请假条交班主任</span></div>
              <div class="list-row"><span class="badge info">3</span><span>请假条留存门卫备查</span></div>
            </div>
          `)}
        </div>
      </div>`
    );
  }

  function gradeStats() {
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const raw = state.grades.rows || [];
    const rows = raw.map((r) => {
      const scores = subjects.map((s) => clamp(Number(r.scores[s]) || 0, 0, 100));
      const total = scores.reduce((a, b) => a + b, 0);
      return { name: r.name, scores: r.scores, total, avg: total / subjects.length };
    }).sort((a, b) => b.total - a.total);
    const all = rows.flatMap((r) => subjects.map((s) => Number(r.scores[s]) || 0));
    const avg = all.length ? round1(all.reduce((a, b) => a + b, 0) / all.length) : 0;
    const pass = all.length ? Math.round(all.filter((s) => s >= 60).length / all.length * 1000) / 10 : 0;
    const excellent = all.length ? Math.round(all.filter((s) => s >= 90).length / all.length * 1000) / 10 : 0;
    const max = all.length ? Math.max(...all) : 0;
    const buckets = [
      { label: "95 分以上", min: 95, color: "#0e8573" },
      { label: "90-94 分", min: 90, max2: 94, color: "#2f9e5f" },
      { label: "80-89 分", min: 80, max2: 89, color: "#2f6fbf" },
      { label: "60-79 分", min: 60, max2: 79, color: "#b9791f" },
      { label: "60 分以下", min: 0, max2: 59, color: "#c04343" }
    ].map((b) => {
      const count = rows.length ? rows.filter((r) => r.total / subjects.length >= b.min && (b.max2 == null || r.total / subjects.length <= b.max2)).length : 0;
      return { ...b, count };
    });
    const subjectAvg = subjects.map((s) => ({
      name: s,
      avg: rows.length ? round1(rows.reduce((sum, r) => sum + (Number(r.scores[s]) || 0), 0) / rows.length) : 0
    }));
    return { rows, subjects, avg, pass, excellent, max, buckets, subjectAvg };
  }

  function pageGrades() {
    const g = gradeStats();
    const noGrades = !g.rows.length;
    const maxBucket = Math.max(...g.buckets.map((b) => b.count), 1);
    const distBars = g.buckets.map((b) => `
      <div class="chart-row">
        <span>${b.label}</span>
        <span class="bar-track"><span class="bar" style="width:${Math.round(b.count / maxBucket * 100)}%;background:${b.color}"></span></span>
        <span class="bar-label">${b.count} 人</span>
      </div>`).join("");
    const maxAvg = Math.max(...g.subjectAvg.map((s) => s.avg), 1);
    const subjBars = g.subjectAvg.map((s) => `
      <div class="bar-item">
        <span class="bar-num">${s.avg}</span>
        <span class="bar-col" style="height:${Math.round(s.avg / maxAvg * 100)}%;background:${(SUBJECT_COLORS[s.name] || ["#5b6770"])[0]}"></span>
        <span class="bar-name">${esc(s.name)}</span>
      </div>`).join("");

    const tableRows = g.rows.map((r, idx) => `
      <tr>
        <td class="num">${idx + 1}</td>
        <td><span class="name-cell">${esc(r.name)}</span></td>
        <td class="num" style="font-weight:700">${r.total}</td>
        ${g.subjects.map((s) => `
          <td class="num">
            <input class="score-input" type="number" min="0" max="100" value="${r.scores[s] ?? ""}" data-grade-name="${esc(r.name)}" data-grade-subject="${esc(s)}" aria-label="${esc(r.name)} ${esc(s)}">
          </td>`).join("")}
        <td class="num">${round1(r.avg)}</td>
      </tr>`).join("");

    return pageShell(
      "成绩分析",
      state.grades.exam,
      `<button class="btn" data-action="open-subjects">${icon("settings")}科目设置</button>
      <button class="btn primary" data-action="add-grade">${icon("plus")}录入成绩</button>
      <button class="btn" data-action="print-page">${icon("printer")}打印</button>`,
      `
        <div class="kpi-inline">
          <div class="kpi-box"><div class="k">平均分</div><div class="v">${g.avg}</div></div>
          <div class="kpi-box"><div class="k">及格率</div><div class="v">${g.pass}%</div></div>
          <div class="kpi-box"><div class="k">优秀率</div><div class="v">${g.excellent}%</div></div>
          <div class="kpi-box"><div class="k">最高分</div><div class="v">${g.max}</div></div>
        </div>
        <div class="grid cols-2">
          ${card("分数段分布", "按平均分", noGrades ? `<div class="empty">暂无成绩记录</div>` : distBars)}
          ${card("各科平均分", "", noGrades ? `<div class="empty">暂无成绩记录</div>` : `<div class="bars-vertical">${subjBars}</div>`)}
        </div>
        <div class="card" style="margin-top:14px">
          <div class="card-head"><h3>成绩明细</h3><span class="sub">点击分数可直接修改</span></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>排名</th><th>姓名</th><th class="num">总分</th>${g.subjects.map((s) => `<th class="num">${esc(s)}</th>`).join("")}<th class="num">平均</th></tr></thead>
              <tbody>${tableRows || `<tr><td colspan="${3 + g.subjects.length + 1}"><div class="empty">暂无成绩记录</div></td></tr>`}</tbody>
            </table>
          </div>
        </div>
      `
    );
  }

  function pageParents() {
    const list = filteredStudents();
    const rows = list.map((s) => `
      <tr>
        <td class="num">${s.no}</td>
        <td><button class="name-link" data-student-profile="${s.id}">${esc(s.name)}</button></td>
        <td>${esc(s.father)}</td>
        <td class="num">${esc(s.fPhone)}</td>
        <td>${esc(s.mother)}</td>
        <td class="num">${esc(s.mPhone)}</td>
        <td style="white-space:normal;min-width:170px">${esc(s.address)}</td>
        <td><div class="row-actions"><button class="mini-btn" data-copy-phone="${esc(s.fPhone)}" title="复制电话">${icon("copy")}</button></div></td>
      </tr>`).join("");

    return pageShell(
      "家长联系",
      "家校沟通联络表 · 信息仅班主任使用",
      `<button class="btn primary" data-action="parent-notice">${icon("mail")}生成通知</button>`,
      `<div class="card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>学号</th><th>学生</th><th>父亲</th><th>父亲电话</th><th>母亲</th><th>母亲电话</th><th>家庭住址</th><th>操作</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="8"><div class="empty">没有匹配的记录</div></td></tr>`}</tbody>
          </table>
        </div>
      </div>`
    );
  }

  function pageCommittee() {
    const roleIcons = ["star", "book", "shield", "brush", "award", "spark", "heart", "target"];
    const cards = state.committee.map((r, i) => `
      <div class="card role-card">
        <div class="role-head">
          <span class="role-ico" style="background:${r.color}">${icon(roleIcons[i % roleIcons.length])}</span>
          <div>
            <div class="role-name">${esc(r.role)}</div>
            <div style="font-size:12.5px;color:var(--muted)">${esc(r.name) || "待定"}</div>
          </div>
        </div>
        <div class="role-duty">${esc(r.duty) || "待补充"}</div>
        <div class="role-contact">
          <span>${esc(r.phone) || "—"}</span>
          <div class="row-actions">
            <button class="mini-btn" data-edit-role="${i}" title="编辑">${icon("pencil")}</button>
            <button class="mini-btn danger" data-del-role="${i}" title="删除">${icon("trash")}</button>
          </div>
        </div>
      </div>`).join("");

    return pageShell(
      "班委分工",
      "每学期换届选举 · 班主任审核",
      `<button class="btn primary" data-action="add-role">${icon("plus")}添加班委</button>`,
      `<div class="role-grid">${cards}</div>
      <div class="card" style="margin-top:14px">
        <div class="card-head"><h3>班委例会</h3><span class="sub badge neutral">每月一次</span></div>
        <div class="card-body" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
          <div class="list-row"><span class="badge info">总结</span><span>反馈班级情况</span></div>
          <div class="list-row"><span class="badge ok">反思</span><span>改进工作方法</span></div>
          <div class="list-row"><span class="badge violet">规划</span><span>部署下月安排</span></div>
        </div>
      </div>`
    );
  }

  function pageNotices() {
    const noticeItems = state.notices.map((n) => `
      <div class="notice-item">
        <div class="head">
          <span class="badge ${n.type === "会议" ? "violet" : n.type === "安全" ? "warn" : "info"}">${esc(n.type)}</span>
          <span class="title">${esc(n.title)}</span>
          <span class="badge ${n.published ? "ok" : "neutral"}">${n.published ? "已发布" : "草稿"}</span>
        </div>
        <div class="content">${esc(n.content)}</div>
        <div class="foot">
          <span style="font-size:12px;color:var(--muted)">${esc(n.date)}</span>
          <div class="row-actions">
            <button class="mini-btn" data-notice-toggle="${n.id}" title="${n.published ? "转为草稿" : "发布"}">${icon(n.published ? "x" : "check")}</button>
            <button class="mini-btn danger" data-notice-del="${n.id}" title="删除">${icon("trash")}</button>
          </div>
        </div>
      </div>`).join("");

    const memos = state.memos.map((m) => `
      <div class="check-row ${m.done ? "done" : ""}">
        <input type="checkbox" data-memo-id="${m.id}" ${m.done ? "checked" : ""}>
        <span class="text">${esc(m.text)}</span>
        <button class="mini-btn danger" data-memo-del="${m.id}">${icon("trash")}</button>
      </div>`).join("");

    return pageShell(
      "通知与备忘",
      `${state.notices.length} 条通知 · ${state.memos.length} 条备忘`,
      `<button class="btn primary" data-action="add-notice">${icon("plus")}新建通知</button>`,
      `<div class="split">
        <div class="stack">
          ${card("通知列表", "", noticeItems || `<div class="empty">暂无通知</div>`)}
        </div>
        <div class="stack">
          ${card("备忘录", "", `
            ${memos || `<div class="empty">暂无备忘</div>`}
            <div class="add-line">
              <input class="input" id="newMemo" placeholder="添加备忘">
              <button class="btn primary" data-action="add-memo">${icon("plus")}添加</button>
            </div>
          `)}
          ${card("本周要点", "", `
            <div class="list-row"><span class="badge info">周一</span><span>升旗仪式 · 检查红领巾</span></div>
            <div class="list-row"><span class="badge warn">周三</span><span>语文单元听写</span></div>
            <div class="list-row"><span class="badge ok">周五</span><span>作业汇总通报</span></div>
          `)}
        </div>
      </div>`
    );
  }

  function pageViolations() {
    const list = [...state.violations].sort((a, b) => b.date.localeCompare(a.date));
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekCount = list.filter((v) => new Date(v.date) >= weekAgo).length;
    const typeCount = {};
    const studentCount = {};
    list.forEach((v) => {
      typeCount[v.type] = (typeCount[v.type] || 0) + 1;
      studentCount[v.student] = (studentCount[v.student] || 0) + 1;
    });
    const typeRows = Object.entries(typeCount).sort((a, b) => b[1] - a[1]);
    const topRows = Object.entries(studentCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxType = Math.max(1, ...typeRows.map((x) => x[1]));
    const maxTop = Math.max(1, ...topRows.map((x) => x[1]));
    const rows = list.map((v) => `
      <tr>
        <td>${esc(v.date)}</td>
        <td><span class="name-cell">${esc(v.student)}</span></td>
        <td><span class="badge danger">${esc(v.type)}</span></td>
        <td style="white-space:normal;min-width:170px">${esc(v.note || "—")}</td>
        <td><button class="mini-btn danger" data-del-violation="${v.id}" title="删除">${icon("trash")}</button></td>
      </tr>`).join("");
    return pageShell(
      "违纪记录",
      `${list.length} 条记录 · 本周 ${weekCount} 条`,
      `<button class="btn primary" data-action="add-violation">${icon("plus")}新增违纪</button>`,
      `
        <div class="stat-grid" style="margin-bottom:16px">
          <div class="stat-card"><div class="label">${icon("alert")}违纪总数</div><div class="value">${list.length}</div></div>
          <div class="stat-card"><div class="label">${icon("calendar")}本周新增</div><div class="value">${weekCount}</div></div>
          <div class="stat-card"><div class="label">${icon("users")}涉及学生</div><div class="value">${Object.keys(studentCount).length}</div></div>
          <div class="stat-card"><div class="label">${icon("target")}类型数</div><div class="value">${typeRows.length}</div></div>
        </div>
        <div class="grid cols-2">
          ${card("类型分布", "", typeRows.length ? typeRows.map(([t, c]) => `
            <div class="chart-row">
              <span>${esc(t)}</span>
              <span class="bar-track"><span class="bar" style="width:${Math.round(c / maxType * 100)}%;background:var(--danger)"></span></span>
              <span class="bar-label">${c} 次</span>
            </div>`).join("") : '<div class="empty">暂无记录</div>')}
          ${card("违纪次数 TOP5", "", topRows.length ? topRows.map(([s, c]) => `
            <div class="chart-row">
              <span>${esc(s)}</span>
              <span class="bar-track"><span class="bar" style="width:${Math.round(c / maxTop * 100)}%;background:var(--warn)"></span></span>
              <span class="bar-label">${c} 次</span>
            </div>`).join("") : '<div class="empty">暂无记录</div>')}
        </div>
        <div class="card" style="margin-top:16px">
          <div class="card-head"><h3>违纪明细</h3></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>日期</th><th>学生</th><th>类型</th><th>说明</th><th>操作</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="5"><div class="empty">暂无记录</div></td></tr>`}</tbody>
            </table>
          </div>
        </div>`
    );
  }

  function pageTalks() {
    const all = [...state.talks].sort((a, b) => b.date.localeCompare(a.date));
    const list = talkFilter ? all.filter((t) => t.student === talkFilter) : all;
    const studentOptions = ["<option value=''>全部学生</option>"].concat(
      [...new Set(state.talks.map((t) => t.student))].sort().map((s) => `<option value="${esc(s)}" ${talkFilter === s ? "selected" : ""}>${esc(s)}</option>`)
    ).join("");
    const rows = list.map((t) => `
      <tr>
        <td>${esc(t.date)}</td>
        <td><span class="name-cell">${esc(t.student)}</span></td>
        <td><span class="badge info">${esc(t.theme || "谈话")}</span></td>
        <td style="white-space:normal;min-width:220px">${esc(t.content || "—")}</td>
        <td><button class="mini-btn danger" data-del-talk="${t.id}" title="删除">${icon("trash")}</button></td>
      </tr>`).join("");
    return pageShell(
      "谈话记录",
      `${list.length} 条谈话`,
      `<select class="select" id="talkFilter">${studentOptions}</select>
      <button class="btn" data-action="export-talks">${icon("download")}导出谈话</button>
      <button class="btn primary" data-action="add-talk">${icon("plus")}新增谈话</button>`,
      `<div class="card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>日期</th><th>学生</th><th>主题</th><th>谈话内容</th><th>操作</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="5"><div class="empty">暂无谈话记录</div></td></tr>`}</tbody>
          </table>
        </div>
      </div>`
    );
  }

  function pageWorks() {
    const list = [...state.works].sort((a, b) => b.date.localeCompare(a.date));
    const typeCount = {};
    list.forEach((w) => { typeCount[w.type] = (typeCount[w.type] || 0) + 1; });
    const typeRows = Object.entries(typeCount).sort((a, b) => b[1] - a[1]);
    const maxType = Math.max(1, ...typeRows.map((x) => x[1]));
    const timeline = list.map((w) => `
      <div class="list-row">
        <span class="badge info">${esc(w.date)}</span>
        <span class="badge violet">${esc(w.type)}</span>
        <div class="main"><div class="d">${esc(w.content)}</div></div>
        <button class="mini-btn danger" data-del-work="${w.id}" title="删除">${icon("trash")}</button>
      </div>`).join("");
    return pageShell(
      "工作留痕",
      `${list.length} 条工作记录`,
      `<button class="btn primary" data-action="add-work">${icon("plus")}新增工作记录</button>`,
      `<div class="split">
        <div class="stack">${card("工作记录时间轴", "", timeline || '<div class="empty">暂无工作记录</div>')}</div>
        <div class="stack">${card("类型统计", "", typeRows.length ? typeRows.map(([t, c]) => `
          <div class="chart-row">
            <span>${esc(t)}</span>
            <span class="bar-track"><span class="bar" style="width:${Math.round(c / maxType * 100)}%;background:var(--violet)"></span></span>
            <span class="bar-label">${c} 条</span>
          </div>`).join("") : '<div class="empty">暂无记录</div>')}</div>
      </div>`
    );
  }

  function pageLeaves() {
    const list = [...state.attendance.leaves].sort((a, b) => (b.period || "").localeCompare(a.period || ""));
    const typeCount = { "事假": 0, "病假": 0, "其他": 0 };
    const studentCount = {};
    list.forEach((l) => {
      const type = l.type || (l.reason.includes("病") ? "病假" : l.reason.includes("事") ? "事假" : "其他");
      l._type = type;
      typeCount[type] = (typeCount[type] || 0) + 1;
      studentCount[l.student] = (studentCount[l.student] || 0) + 1;
    });
    const topRows = Object.entries(studentCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxType = Math.max(1, ...Object.values(typeCount));
    const maxTop = Math.max(1, ...topRows.map((x) => x[1]));
    const rows = list.map((l) => `
      <tr>
        <td>${esc(l.period || "—")}</td>
        <td><span class="name-cell">${esc(l.student)}</span></td>
        <td><span class="badge warn">${esc(l._type)}</span></td>
        <td style="white-space:normal;min-width:150px">${esc(l.reason || "—")}</td>
        <td><span class="badge ${l.status === "已批准" ? "ok" : "warn"}">${esc(l.status || "待确认")}</span></td>
        <td><button class="mini-btn danger" data-del-leave="${l.id}" title="删除">${icon("trash")}</button></td>
      </tr>`).join("");
    return pageShell(
      "请假管理",
      `${list.length} 条请假记录`,
      `<button class="btn" data-action="export-leave-notes">${icon("download")}导出请假条</button>
      <button class="btn primary" data-action="add-leave">${icon("plus")}登记请假</button>`,
      `
        <div class="grid cols-2" style="margin-bottom:16px">
          ${card("请假类型占比", "", Object.entries(typeCount).map(([t, c]) => `
            <div class="chart-row">
              <span>${t}</span>
              <span class="bar-track"><span class="bar" style="width:${Math.round(c / maxType * 100)}%;background:${t === "病假" ? "#c04343" : t === "事假" ? "#b9791f" : "#6d5bb8"}"></span></span>
              <span class="bar-label">${c} 次</span>
            </div>`).join(""))}
          ${card("请假次数 TOP5", "", topRows.length ? topRows.map(([s, c]) => `
            <div class="chart-row">
              <span>${esc(s)}</span>
              <span class="bar-track"><span class="bar" style="width:${Math.round(c / maxTop * 100)}%;background:var(--info)"></span></span>
              <span class="bar-label">${c} 次</span>
            </div>`).join("") : '<div class="empty">暂无记录</div>')}
        </div>
        <div class="card">
          <div class="card-head"><h3>请假记录</h3></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>时间</th><th>学生</th><th>类型</th><th>原因</th><th>状态</th><th>操作</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="6"><div class="empty">暂无请假记录</div></td></tr>`}</tbody>
            </table>
          </div>
        </div>`
    );
  }

  function openModal(html, width) {
    const root = $("#modalRoot");
    root.innerHTML = `
      <div class="modal-mask">
        <div class="modal" style="${width ? `width:min(${width}px,100%)` : ""}">
          ${html}
        </div>
      </div>`;
    fillIcons();
    const first = $("input, select, textarea, button:not(.modal-close)", root);
    if (first) setTimeout(() => first.focus(), 30);
  }

  function closeModal() {
    $("#modalRoot").innerHTML = "";
  }

  function modalShell(title, body, foot) {
    return `
      <div class="modal-head">
        <h3>${esc(title)}</h3>
        <button class="icon-btn modal-close" data-action="close-modal">${icon("x")}</button>
      </div>
      <div class="modal-body">${body}</div>
      ${foot ? `<div class="modal-foot">${foot}</div>` : ""}
    `;
  }

  function openStudentModal(id) {
    const s = id ? studentById(id) : null;
    const title = s ? "编辑学生" : "添加学生";
    const body = `
      <input type="hidden" id="sf-id" value="${s ? s.id : ""}">
      <div class="field-row">
        <div class="field"><label>学号</label><input class="input" id="sf-no" type="number" min="1" value="${s ? s.no : state.students.length + 1}"></div>
        <div class="field"><label>姓名</label><input class="input" id="sf-name" value="${s ? esc(s.name) : ""}" required></div>
      </div>
      <div class="field-row">
        <div class="field"><label>性别</label><select class="select" id="sf-gender"><option value="男" ${s && s.gender === "男" ? "selected" : ""}>男</option><option value="女" ${s && s.gender === "女" ? "selected" : ""}>女</option></select></div>
        <div class="field"><label>生日</label><input class="input" id="sf-birth" type="date" value="${s ? s.birth : "2020-09-01"}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>父亲</label><input class="input" id="sf-father" value="${s ? esc(s.father) : ""}"></div>
        <div class="field"><label>父亲电话</label><input class="input" id="sf-fphone" value="${s ? esc(s.fPhone) : ""}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>母亲</label><input class="input" id="sf-mother" value="${s ? esc(s.mother) : ""}"></div>
        <div class="field"><label>母亲电话</label><input class="input" id="sf-mphone" value="${s ? esc(s.mPhone) : ""}"></div>
      </div>
      <div class="field"><label>家庭住址</label><input class="input" id="sf-address" value="${s ? esc(s.address) : ""}"></div>
      <div class="field"><label>备注</label><input class="input" id="sf-note" value="${s ? esc(s.note) : ""}"></div>
      <label class="check-row" style="border:0;padding:0"><input type="checkbox" id="sf-leader" ${s && s.leader ? "checked" : ""}><span class="text">组长</span></label>
    `;
    openModal(modalShell(title, body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-student">保存</button>
    `));
  }

  const ROSTER_COL_ALIASES = {
    name: ["姓名", "名字", "学生姓名", "学生"],
    no: ["学号", "序号", "编号"],
    gender: ["性别"],
    birth: ["生日", "出生日期", "出生"],
    leader: ["组长", "是否组长", "小干部"],
    father: ["父亲", "爸爸"],
    mother: ["母亲", "妈妈"],
    fPhone: ["父亲电话", "爸爸电话", "父电话", "家长电话1"],
    mPhone: ["母亲电话", "妈妈电话", "母电话", "家长电话2"],
    address: ["家庭住址", "住址", "地址"],
    note: ["备注"]
  };
  const ROSTER_COL_LABELS = {
    name: "姓名", no: "学号", gender: "性别", birth: "生日", leader: "组长",
    father: "父亲", mother: "母亲", fPhone: "父亲电话", mPhone: "母亲电话",
    address: "住址", note: "备注"
  };

  function parseRosterText(text) {
    const lines = String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const count = (line, ch) => line.split(ch).length - 1;
    const delims = [",", "，", "\t", ";", "；"];
    let best = "\t";
    let bestCount = -1;
    for (const d of delims) {
      let c = 0;
      for (const line of lines.slice(0, 5)) c += count(line, d);
      if (c > bestCount) { bestCount = c; best = d; }
    }
    if (bestCount <= 0) {
      return lines.map((name) => ({ name }));
    }
    const rows = lines.map((line) => line.split(best).map((cell) => cell.trim()));
    const isHeader = (cells) => cells.some((cell) => Object.values(ROSTER_COL_ALIASES).flat().some((a) => cell.includes(a)));
    const headerIdx = rows.findIndex((cells, i) => i < 3 && isHeader(cells));
    let colMap = null;
    let dataRows = rows;
    if (headerIdx >= 0) {
      const header = rows[headerIdx];
      colMap = {};
      header.forEach((cell, idx) => {
        let bestKey = null;
        let bestLen = 0;
        for (const [key, aliases] of Object.entries(ROSTER_COL_ALIASES)) {
          for (const a of aliases) {
            if (cell.includes(a) && a.length > bestLen) {
              bestLen = a.length;
              bestKey = key;
            }
          }
        }
        if (bestKey) colMap[idx] = bestKey;
      });
      dataRows = rows.slice(headerIdx + 1);
    }
    const normalizeBirth = (v) => {
      const s = String(v || "").trim().replace(/[./]/g, "-");
      const m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      return m ? `${m[1]}-${pad(Number(m[2]))}-${pad(Number(m[3]))}` : s;
    };
    const isLeader = (v) => ["是", "组长", "√", "✓", "1", "true"].includes(String(v || "").trim());
    return dataRows.map((cells) => {
      const rec = {};
      cells.forEach((cell, idx) => {
        const key = colMap ? colMap[idx] : ["name", "gender", "birth", "father", "fPhone", "mother", "mPhone", "address", "note"][idx];
        if (key) rec[key] = cell;
      });
      if (!rec.name) return null;
      if (rec.birth) rec.birth = normalizeBirth(rec.birth);
      if (rec.leader) rec.leader = isLeader(rec.leader);
      if (rec.no) rec.no = Number(String(rec.no).replace(/\D/g, "")) || "";
      return rec;
    }).filter(Boolean);
  }

  function openRosterImportModal() {
    const body = `
      <div class="field"><label>选择文件（CSV / TXT）</label><input class="input" type="file" id="ri-file" accept=".csv,.txt,text/csv,text/plain"></div>
      <div class="field"><label>或直接粘贴表格</label><textarea class="textarea" id="ri-paste" style="min-height:110px" placeholder="姓名,性别,生日,父亲,父亲电话,母亲,母亲电话,住址"></textarea></div>
      <div class="field"><label>导入方式</label>
        <div class="seg" style="display:inline-flex">
          <button type="button" class="seg-opt ${rosterImportMode === "append" ? "is-active" : ""}" data-ri-mode="append">追加</button>
          <button type="button" class="seg-opt ${rosterImportMode === "replace" ? "is-active" : ""}" data-ri-mode="replace">覆盖名单</button>
        </div>
      </div>
      <div class="field"><label>预览</label><div id="ri-preview"></div></div>
    `;
    openModal(modalShell("一键导入名单", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="import-roster-confirm">导入</button>
    `), 640);
    updateRosterPreview();
  }

  function updateRosterPreview() {
    const box = $("#ri-preview");
    if (!box) return;
    const parsed = parseRosterText($("#ri-paste") ? $("#ri-paste").value : "");
    if (!parsed.length) {
      box.innerHTML = `<div class="empty">暂无内容</div>`;
      return;
    }
    const keys = [...new Set(parsed.flatMap((r) => Object.keys(r)))];
    const previewRows = parsed.slice(0, 5).map((r) => `
      <tr>${keys.map((k) => `<td>${esc(r[k] ?? "")}</td>`).join("")}</tr>`).join("");
    box.innerHTML = `
      <div class="sub" style="margin-bottom:6px;color:var(--muted);font-size:12px">共 ${parsed.length} 行</div>
      <div class="table-wrap"><table>
        <thead><tr>${keys.map((k) => `<th>${ROSTER_COL_LABELS[k] || k}</th>`).join("")}</tr></thead>
        <tbody>${previewRows}</tbody>
      </table></div>`;
  }

  function importRosterRows(parsed) {
    const replace = rosterImportMode === "replace";
    const base = replace ? [] : [...state.students];
    const maxId = Math.max(0, ...base.map((s) => s.id));
    const usedNo = new Set(base.map((s) => s.no));
    parsed.forEach((p, i) => {
      let no = p.no ? Number(p.no) : maxId + i + 1;
      if (usedNo.has(no)) no = maxId + i + 1;
      usedNo.add(no);
      base.push({
        id: maxId + i + 1,
        no,
        name: p.name,
        gender: p.gender || "男",
        birth: p.birth || "",
        leader: !!p.leader,
        father: p.father || "",
        mother: p.mother || "",
        fPhone: p.fPhone || "",
        mPhone: p.mPhone || "",
        address: p.address || "",
        note: p.note || ""
      });
    });
    state.students = base.sort((a, b) => a.no - b.no);
    if (replace) state.seats.assignments = {};
    save();
    renderPage();
    toast(`已导入 ${parsed.length} 名学生`, "ok");
  }

  function openSeatModal(key) {
    const [row, col] = key.split("-").map(Number);
    const current = state.seats.assignments[key];
    const options = [`<option value="">空位</option>`].concat(state.students.map((s) =>
      `<option value="${s.id}" ${Number(current) === s.id ? "selected" : ""}>${esc(s.name)}（${s.no}号）</option>`)).join("");
    openModal(modalShell(`调整座位 · 第${row}排第${col}座`, `
      <div class="field"><label>选择学生</label><select class="select" id="seatSelect" style="width:100%">${options}</select></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-seat" data-seat-key="${key}">保存</button>
    `));
  }

  function openSeatsModal() {
    const body = `
      <div class="field-row">
        <div class="field"><label>列数</label><input class="input" id="st-cols" type="number" min="1" max="12" value="${state.seats.cols}"></div>
        <div class="field"><label>排数</label><input class="input" id="st-rows" type="number" min="1" max="20" value="${state.seats.rows}"></div>
      </div>
    `;
    openModal(modalShell("设置座位行列", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-seats">保存</button>
    `));
  }

  function openSubjectModal(key) {
    const [day, idx] = key.split("-");
    const current = state.timetable.grid[day][Number(idx)];
    const options = [`<option value="">空</option>`].concat(SUBJECTS.map((s) =>
      `<option value="${s}" ${current === s ? "selected" : ""}>${s}</option>`)).join("");
    openModal(modalShell(`${day} · ${state.timetable.periods[Number(idx)].name}`, `
      <div class="field"><label>科目</label><select class="select" id="subjectSelect" style="width:100%">${options}</select></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-subject" data-subject-key="${key}">保存</button>
    `));
  }

  function openPeriodModal(idx) {
    const p = state.timetable.periods[Number(idx)];
    const body = `
      <div class="field-row">
        <div class="field"><label>节次名称</label><input class="input" id="pt-name" value="${esc(p.name)}"></div>
        <div class="field"><label>时间</label><input class="input" id="pt-time" value="${esc(p.time)}" placeholder="例如 08:20-09:00"></div>
      </div>
    `;
    openModal(modalShell("编辑时间", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-period" data-period-idx="${idx}">保存</button>
    `));
  }

  function openGradeModal() {
    if (!state.students.length) {
      toast("请先在花名册添加学生", "danger");
      return;
    }
    const options = state.students.map((s) => `<option value="${s.id}">${esc(s.name)}（${s.no}号）</option>`).join("");
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const scoreFields = subjects.map((s) => `
      <div class="field"><label>${s}</label><input class="input" id="gs-${s}" type="number" min="0" max="100" placeholder="分数"></div>`).join("");
    openModal(modalShell("录入成绩", `
      <div class="field"><label>学生</label><select class="select" id="gs-student" style="width:100%">${options}</select></div>
      <div class="field-row">${scoreFields}</div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-grade">保存</button>
    `));
  }

  function openNoticeModal() {
    const body = `
      <div class="field-row">
        <div class="field"><label>标题</label><input class="input" id="nf-title"></div>
        <div class="field"><label>类型</label><select class="select" id="nf-type"><option>通知</option><option>会议</option><option>安全</option><option>事务</option></select></div>
      </div>
      <div class="field"><label>日期</label><input class="input" id="nf-date" type="date" value="${todayKey()}"></div>
      <div class="field"><label>内容</label><textarea class="textarea" id="nf-content"></textarea></div>
      <label class="check-row" style="border:0;padding:0"><input type="checkbox" id="nf-published" checked><span class="text">发布</span></label>
    `;
    openModal(modalShell("新建通知", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-notice">保存</button>
    `));
  }

  function studentOptionsHtml(selected = "") {
    return ["<option value=''>请选择学生</option>"].concat(
      state.students.map((s) => `<option value="${s.name}" ${selected === s.name ? "selected" : ""}>${esc(s.name)}（${s.no}号）</option>`)
    ).join("");
  }

  function openViolationModal() {
    if (!state.students.length) { toast("请先在花名册添加学生", "danger"); return; }
    openModal(modalShell("新增违纪", `
      <div class="field"><label>学生</label><select class="select" id="vf-student" style="width:100%">${studentOptionsHtml()}</select></div>
      <div class="field-row">
        <div class="field"><label>日期</label><input class="input" id="vf-date" type="date" value="${todayKey()}"></div>
        <div class="field"><label>类型</label><select class="select" id="vf-type"><option>课堂说话</option><option>未交作业</option><option>迟到</option><option>课间追逐</option><option>其他</option></select></div>
      </div>
      <div class="field"><label>说明</label><textarea class="textarea" id="vf-note"></textarea></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-violation">保存</button>
    `));
  }

  function openTalkModal() {
    if (!state.students.length) { toast("请先在花名册添加学生", "danger"); return; }
    openModal(modalShell("新增谈话", `
      <div class="field"><label>学生</label><select class="select" id="tf-student" style="width:100%">${studentOptionsHtml()}</select></div>
      <div class="field-row">
        <div class="field"><label>日期</label><input class="input" id="tf-date" type="date" value="${todayKey()}"></div>
        <div class="field"><label>主题</label><input class="input" id="tf-theme" placeholder="学习状态 / 纪律 / 作业"></div>
      </div>
      <div class="field"><label>谈话内容</label><textarea class="textarea" id="tf-content"></textarea></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-talk">保存</button>
    `));
  }

  function openWorkModal() {
    openModal(modalShell("新增工作记录", `
      <div class="field-row">
        <div class="field"><label>日期</label><input class="input" id="wf-date" type="date" value="${todayKey()}"></div>
        <div class="field"><label>类型</label><select class="select" id="wf-type"><option>家长会</option><option>班会</option><option>安全提醒</option><option>班级事务</option><option>个别教育</option><option>其他</option></select></div>
      </div>
      <div class="field"><label>内容</label><textarea class="textarea" id="wf-content"></textarea></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-work">保存</button>
    `));
  }

  function openLeaveModal() {
    if (!state.students.length) { toast("请先在花名册添加学生", "danger"); return; }
    openModal(modalShell("登记请假", `
      <div class="field"><label>学生</label><select class="select" id="lf-student" style="width:100%">${studentOptionsHtml()}</select></div>
      <div class="field-row">
        <div class="field"><label>类型</label><select class="select" id="lf-type"><option>事假</option><option>病假</option><option>其他</option></select></div>
        <div class="field"><label>状态</label><select class="select" id="lf-status"><option>待确认</option><option>已批准</option></select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>开始日期</label><input class="input" id="lf-start" type="date" value="${todayKey()}"></div>
        <div class="field"><label>结束日期</label><input class="input" id="lf-end" type="date"></div>
      </div>
      <div class="field"><label>原因</label><textarea class="textarea" id="lf-reason"></textarea></div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-leave">保存</button>
    `));
  }

  function openHomeworkAssignmentModal() {
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const opts = subjects.concat(["书法"]).filter((s, i, arr) => arr.indexOf(s) === i).map((s) => `<option>${s}</option>`).join("");
    openModal(modalShell("布置作业", `
      <div class="field-row">
        <div class="field"><label>科目</label><select class="select" id="ha-subject">${opts}</select></div>
        <div class="field"><label>总人数</label><input class="input" id="ha-total" type="number" min="1" value="${state.students.length || 1}"></div>
      </div>
      <div class="field"><label>作业内容</label><textarea class="textarea" id="ha-content"></textarea></div>
      <div class="field-row">
        <div class="field"><label>布置日期</label><input class="input" id="ha-assign" type="date" value="${todayKey()}"></div>
        <div class="field"><label>截止日期</label><input class="input" id="ha-due" type="date"></div>
      </div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-homework-assignment">保存</button>
    `));
  }

  function openSubjectsModal() {
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const chips = subjects.map((s, i) => `
      <span class="chip" style="padding:5px 6px 5px 10px">${esc(s)}
        <button class="mini-btn danger" data-remove-subject="${i}" style="width:20px;height:20px;margin-left:5px">${icon("x")}</button>
      </span>`).join("");
    openModal(modalShell("科目设置", `
      <div class="field"><label>当前科目</label><div class="legend-line">${chips}</div></div>
      <div class="add-line">
        <input class="input" id="newSubject" placeholder="科目名称">
        <button class="btn primary" data-action="add-subject">${icon("plus")}添加</button>
      </div>
    `, `
      <button class="btn primary" data-action="close-modal">完成</button>
    `), 560);
  }

  function openAssignmentSubmittedModal(id) {
    const a = (state.homeworkAssignments || []).find((x) => x.id === id);
    if (!a) return;
    openModal(modalShell("录入作业提交数", `
      <div class="field"><label>作业内容</label><div>${esc(a.subject)} · ${esc(a.content)}</div></div>
      <div class="field-row">
        <div class="field"><label>已提交</label><input class="input" id="ha-submitted" type="number" min="0" max="${a.total}" value="${a.submitted}"></div>
        <div class="field"><label>总人数</label><div style="padding-top:8px">${a.total} 人</div></div>
      </div>
    `, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-assignment-submitted" data-assignment-id="${a.id}">保存</button>
    `), 520);
  }

  function openStudentProfile(id) {
    const s = studentById(id);
    if (!s) return;
    const seat = seatOf(s.id);
    const violations = state.violations.filter((v) => v.student === s.name);
    const talks = state.talks.filter((t) => t.student === s.name);
    const leaves = state.attendance.leaves.filter((l) => l.student === s.name);
    const gradeRow = state.grades.rows.find((r) => r.name === s.name);
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const avg = gradeRow ? round1(subjects.reduce((sum, subj) => sum + (Number(gradeRow.scores[subj]) || 0), 0) / subjects.length) : null;
    const missing = state.homework.rows.flatMap((r) => r.missing).filter((n) => n === s.name).length;
    const vioRows = violations.slice(0, 3).map((v) => `<div class="list-row"><span class="badge danger">${esc(v.date)}</span><div class="main"><div class="d">${esc(v.type)} · ${esc(v.note || "")}</div></div></div>`).join("");
    const talkRows = talks.slice(0, 3).map((t) => `<div class="list-row"><span class="badge info">${esc(t.date)}</span><div class="main"><div class="d">${esc(t.theme || "谈话")} · ${esc(t.content || "")}</div></div></div>`).join("");
    const leaveRows = leaves.slice(0, 3).map((l) => `<div class="list-row"><span class="badge warn">${esc(l.period || "")}</span><div class="main"><div class="d">${esc(l.reason || "")}</div></div></div>`).join("");
    const body = `
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">
        <div class="brand-mark" style="font-size:20px">${esc(s.name.slice(0, 1))}</div>
        <div>
          <div style="font-size:18px;font-weight:800">${esc(s.name)} ${s.leader ? '<span class="badge warn">组长</span>' : ""}</div>
          <div style="color:var(--muted);font-size:12.5px;margin-top:3px">${s.gender} · 学号 ${s.no} · ${seat ? seat.replace("-", "排") + "座" : "未安排座位"}</div>
        </div>
      </div>
      <div class="grid cols-4" style="margin-bottom:16px">
        <div class="kpi-box"><div class="k">平均分</div><div class="v">${avg ?? "—"}</div></div>
        <div class="kpi-box"><div class="k">违纪</div><div class="v">${violations.length}</div></div>
        <div class="kpi-box"><div class="k">请假</div><div class="v">${leaves.length}</div></div>
        <div class="kpi-box"><div class="k">未交作业</div><div class="v">${missing}</div></div>
      </div>
      <div class="field-row">
        <div class="field"><label>生日</label><div>${esc(s.birth || "—")}</div></div>
        <div class="field"><label>电话</label><div>${esc(s.fPhone || "—")}</div></div>
      </div>
      <div class="field-row">
        <div class="field"><label>家长</label><div>${esc(s.father || "—")} / ${esc(s.mother || "—")}</div></div>
        <div class="field"><label>家庭住址</label><div>${esc(s.address || "—")}</div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:8px">
        <div><div class="sub" style="margin-bottom:6px">最近违纪</div>${vioRows || '<div class="empty">无</div>'}</div>
        <div><div class="sub" style="margin-bottom:6px">最近谈话</div>${talkRows || '<div class="empty">无</div>'}</div>
      </div>
      <div style="margin-top:10px"><div class="sub" style="margin-bottom:6px">请假记录</div>${leaveRows || '<div class="empty">无</div>'}</div>
    `;
    openModal(modalShell("学生个人档案", body, `
      <button class="btn" data-action="export-student-report" data-student-id="${s.id}">${icon("download")}导出报告</button>
      <button class="btn primary" data-action="close-modal">完成</button>
    `), 680);
  }

  function openRoleModal(idx = null) {
    const isNew = idx == null;
    const r = isNew
      ? { role: "", name: "", phone: "", duty: "", color: ROLE_COLORS[state.committee.length % ROLE_COLORS.length] }
      : state.committee[idx];
    const body = `
      <input type="hidden" id="rf-index" value="${isNew ? -1 : idx}">
      <div class="field-row">
        <div class="field"><label>职务</label><input class="input" id="rf-role" value="${esc(r.role)}"></div>
        <div class="field"><label>姓名</label><input class="input" id="rf-name" value="${esc(r.name)}"></div>
      </div>
      <div class="field"><label>电话</label><input class="input" id="rf-phone" value="${esc(r.phone)}"></div>
      <div class="field"><label>职责</label><textarea class="textarea" id="rf-duty">${esc(r.duty)}</textarea></div>
    `;
    openModal(modalShell(isNew ? "添加班委" : "编辑班委", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-role">保存</button>
    `));
  }

  function openClassModal() {
    const ci = state.classInfo;
    const body = `
      <div class="field-row">
        <div class="field"><label>学校</label><input class="input" id="cf-school" value="${esc(ci.school)}"></div>
        <div class="field"><label>班级</label><input class="input" id="cf-class" value="${esc(ci.className)}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>班主任</label><input class="input" id="cf-teacher" value="${esc(ci.headTeacher)}"></div>
        <div class="field"><label>学年</label><input class="input" id="cf-year" value="${esc(ci.year)}"></div>
      </div>
    `;
    openModal(modalShell("编辑班级信息", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-class">保存</button>
    `));
  }

  function openDutyModal(day) {
    const d = state.duty.find((x) => x.day === day);
    if (!d) return;
    const body = `
      <div class="field"><label>值日组长</label><input class="input" id="df-leader" value="${esc(d.leader)}"></div>
      <div class="field"><label>组员（用逗号或顿号分隔）</label><input class="input" id="df-members" value="${esc(d.members.join("、"))}"></div>
    `;
    openModal(modalShell(`编辑 ${day} 值日组`, body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn primary" data-action="save-duty" data-duty-day="${esc(day)}">保存</button>
    `));
  }

  function openParentNoticeModal() {
    const templateOptions = Object.entries(NOTICE_TEMPLATES).map(([key, t]) => `<option value="${key}">${t.label}</option>`).join("");
    const body = `
      <div class="field-row">
        <div class="field"><label>模板</label><select class="select" id="pn-template">${templateOptions}</select></div>
        <div class="field"><label>班主任</label><input class="input" id="pn-teacher" value="${esc(state.classInfo.headTeacher)}"></div>
      </div>
      <div class="field"><label>通知内容</label><textarea class="textarea" id="pn-output" style="min-height:150px"></textarea></div>
    `;
    openModal(modalShell("生成家长通知", body, `
      <button class="btn" data-action="close-modal">取消</button>
      <button class="btn" data-action="copy-notice">${icon("copy")}复制</button>
    `), 620);
    generateParentNotice();
  }

  function generateParentNotice() {
    const tpl = NOTICE_TEMPLATES[$("#pn-template").value];
    const teacher = $("#pn-teacher").value.trim() || state.classInfo.headTeacher;
    $("#pn-output").value = `${tpl.text}\n\n${state.classInfo.className} ${teacher}\n${todayKey()}`;
  }

  function openDataModal() {
    const body = `
      <div style="display:grid;gap:10px">
        <button class="btn" data-action="edit-class">${icon("pencil")}编辑班级信息</button>
        <button class="btn" data-action="export-json">${icon("download")}导出数据（JSON）</button>
        <button class="btn" data-action="export-students-csv">${icon("download")}导出学生名单（Excel）</button>
        <button class="btn" data-action="export-grades-csv">${icon("download")}导出成绩（Excel）</button>
        <label class="btn" style="justify-content:center">${icon("upload")}导入数据<input type="file" id="importFile" accept="application/json" style="display:none"></label>
        <button class="btn danger" data-action="reset-data">${icon("refresh")}清空数据</button>
        <button class="btn" data-action="load-demo">${icon("spark")}载入示例数据</button>
        <button class="btn" data-action="print-page">${icon("printer")}打印当前页面</button>
      </div>
    `;
    openModal(modalShell("数据管理", body, `
      <button class="btn primary" data-action="close-modal">完成</button>
    `));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `班主任工作台数据-${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
    toast("数据已导出", "ok");
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  }

  function exportCsv(filename, header, rows) {
    const csv = "\ufeff" + [header, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
    toast("文件已导出", "ok");
  }

  function exportStudentReport(id) {
    const s = studentById(id);
    if (!s) return;
    const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
    const gradeRow = state.grades.rows.find((r) => r.name === s.name);
    const avg = gradeRow ? round1(subjects.reduce((sum, subj) => sum + (Number(gradeRow.scores[subj]) || 0), 0) / subjects.length) : "无";
    const violations = state.violations.filter((v) => v.student === s.name);
    const talks = state.talks.filter((t) => t.student === s.name);
    const leaves = state.attendance.leaves.filter((l) => l.student === s.name);
    const text = [
      `学生个人报告：${s.name}`,
      `班级：${state.classInfo.className}`,
      `学号：${s.no}    性别：${s.gender}    生日：${s.birth || "—"}`,
      `家长：${s.father || "—"} / ${s.mother || "—"}    电话：${s.fPhone || "—"}`,
      `住址：${s.address || "—"}`,
      "",
      `平均分：${avg}    违纪：${violations.length} 次    请假：${leaves.length} 次`,
      "",
      "最近违纪：",
      ...(violations.slice(0, 5).map((v) => `${v.date} ${v.type} ${v.note || ""}`) || ["无"]),
      "",
      "最近谈话：",
      ...(talks.slice(0, 5).map((t) => `${t.date} ${t.theme || "谈话"} ${t.content || ""}`) || ["无"]),
      "",
      "请假记录：",
      ...(leaves.slice(0, 5).map((l) => `${l.period || ""} ${l.reason || ""}`) || ["无"])
    ].join("\n");
    downloadText(`个人报告-${s.name}.txt`, text);
    toast("个人报告已导出", "ok");
  }

  function exportTalksTxt() {
    const list = talkFilter ? state.talks.filter((t) => t.student === talkFilter) : state.talks;
    const text = [
      `谈话记录（${state.classInfo.className}）`,
      "",
      ...list.map((t) => `${t.date} | ${t.student} | ${t.theme || "谈话"}\n${t.content || ""}`)
    ].join("\n");
    downloadText(`谈话记录-${todayKey()}.txt`, text);
    toast("谈话记录已导出", "ok");
  }

  function exportLeaveNotesTxt() {
    const text = [
      `请假条（${state.classInfo.className}）`,
      "",
      ...state.attendance.leaves.map((l) => [
        `学生：${l.student}    时间：${l.period || "—"}    类型：${l.type || "其他"}`,
        `原因：${l.reason || "—"}    状态：${l.status || "待确认"}`,
        `家长签字：__________    班主任签字：__________`
      ].join("\n"))
    ].join("\n\n");
    downloadText(`请假条-${todayKey()}.txt`, text);
    toast("请假条已导出", "ok");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        return true;
      } catch (e2) {
        return false;
      }
    }
  }

  function shuffleSeats() {
    const ids = state.students.map((s) => s.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    const assignments = {};
    ids.forEach((id, i) => {
      assignments[`${Math.floor(i / state.seats.cols) + 1}-${(i % state.seats.cols) + 1}`] = id;
    });
    state.seats.assignments = assignments;
    save();
    renderPage();
    toast("座位已重新编排", "ok");
  }

  function resetSeats() {
    const assignments = {};
    state.students.forEach((s, i) => {
      assignments[`${Math.floor(i / state.seats.cols) + 1}-${(i % state.seats.cols) + 1}`] = s.id;
    });
    state.seats.assignments = assignments;
    save();
    renderPage();
    toast("已恢复默认座位", "ok");
  }

  function resetTimetable() {
    state.timetable = buildBlank().timetable;
    save();
    renderPage();
    toast("课程表已恢复默认", "ok");
  }

  function moveSeat(fromKey, toKey) {
    const a = state.seats.assignments;
    if (!(fromKey in a) || fromKey === toKey) return;
    const sid = a[fromKey];
    const other = a[toKey] ?? null;
    if (other != null) a[fromKey] = Number(other);
    else delete a[fromKey];
    a[toKey] = Number(sid);
    save();
    renderPage();
    toast("座位已调整", "ok");
  }

  let pendingConfirm = null;
  let dragState = null;
  let suppressSeatClickUntil = 0;

  document.addEventListener("pointerdown", (e) => {
    const seat = e.target.closest(".seat.draggable");
    if (!seat) return;
    dragState = { fromKey: seat.dataset.seatKey, startX: e.clientX, startY: e.clientY, moved: false };
  });

  document.addEventListener("pointermove", (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) > 5) {
      dragState.moved = true;
      const src = document.querySelector(`.seat[data-seat-key="${dragState.fromKey}"]`);
      if (src) src.classList.add("dragging");
    }
    if (!dragState.moved) return;
    $$(".seat.drag-over").forEach((el) => el.classList.remove("drag-over"));
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const seat = el && el.closest(".seat");
    if (seat) seat.classList.add("drag-over");
  });

  document.addEventListener("pointerup", (e) => {
    if (!dragState) return;
    const moved = dragState.moved;
    const fromKey = dragState.fromKey;
    dragState = null;
    $$(".seat.dragging, .seat.drag-over").forEach((el) => el.classList.remove("dragging", "drag-over"));
    if (moved) {
      suppressSeatClickUntil = Date.now() + 250;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const seat = el && el.closest(".seat");
      if (seat && seat.dataset.seatKey && seat.dataset.seatKey !== fromKey) {
        moveSeat(fromKey, seat.dataset.seatKey);
      }
    }
  });

  document.addEventListener("pointercancel", () => {
    dragState = null;
    $$(".seat.dragging, .seat.drag-over").forEach((el) => el.classList.remove("dragging", "drag-over"));
  });

  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { setTab(nav.dataset.nav); return; }

    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) { setTab(tabBtn.dataset.tab); return; }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      const actions = {
        "close-modal": () => { pendingConfirm = null; closeModal(); },
        "confirm-ok": () => {
          const fn = pendingConfirm;
          pendingConfirm = null;
          closeModal();
          if (fn) fn();
        },
        "open-data": openDataModal,
        "add-student": () => openStudentModal(null),
        "import-roster": openRosterImportModal,
        "import-roster-confirm": () => {
          const parsed = parseRosterText($("#ri-paste").value);
          if (!parsed.length) { toast("没有可导入的内容", "danger"); return; }
          importRosterRows(parsed);
          closeModal();
        },
        "quick-add": () => openStudentModal(null),
        "quick-attendance": () => setTab("homework"),
        "quick-notice": () => { setTab("notices"); setTimeout(openNoticeModal, 30); },
        "quick-export": exportJson,
        "add-todo": () => {
          const input = $("#newTodo");
          const val = input.value.trim();
          if (!val) return;
          state.todos.unshift({ id: uid(), text: val, done: false });
          save(); renderPage(); toast("已添加待办", "ok");
        },
        "add-memo": () => {
          const input = $("#newMemo");
          const val = input.value.trim();
          if (!val) return;
          state.memos.unshift({ id: uid(), text: val, done: false });
          save(); renderPage(); toast("已添加备忘", "ok");
        },
        "add-notice": openNoticeModal,
        "add-role": () => openRoleModal(null),
        "edit-class": openClassModal,
        "parent-notice": openParentNoticeModal,
        "add-grade": openGradeModal,
        "open-subjects": openSubjectsModal,
        "add-subject": () => {
          const val = $("#newSubject").value.trim();
          if (!val) { toast("请输入科目名称", "danger"); return; }
          if (!state.gradeSubjects.includes(val)) state.gradeSubjects.push(val);
          save(); openSubjectsModal(); toast("科目已添加", "ok");
        },
        "add-violation": openViolationModal,
        "save-violation": () => {
          const student = $("#vf-student").value;
          if (!student) { toast("请选择学生", "danger"); return; }
          state.violations.push({ id: uid(), date: $("#vf-date").value || todayKey(), student, type: $("#vf-type").value, note: $("#vf-note").value.trim() });
          save(); closeModal(); renderPage(); toast("违纪已记录", "ok");
        },
        "add-talk": openTalkModal,
        "save-talk": () => {
          const student = $("#tf-student").value;
          if (!student) { toast("请选择学生", "danger"); return; }
          state.talks.push({ id: uid(), date: $("#tf-date").value || todayKey(), student, theme: $("#tf-theme").value.trim(), content: $("#tf-content").value.trim() });
          save(); closeModal(); renderPage(); toast("谈话已记录", "ok");
        },
        "add-work": openWorkModal,
        "save-work": () => {
          const content = $("#wf-content").value.trim();
          if (!content) { toast("请填写内容", "danger"); return; }
          state.works.push({ id: uid(), date: $("#wf-date").value || todayKey(), type: $("#wf-type").value, content });
          save(); closeModal(); renderPage(); toast("工作记录已保存", "ok");
        },
        "add-leave": openLeaveModal,
        "save-leave": () => {
          const student = $("#lf-student").value;
          if (!student) { toast("请选择学生", "danger"); return; }
          const start = $("#lf-start").value || todayKey();
          const end = $("#lf-end").value;
          state.attendance.leaves.push({
            id: uid(), student, type: $("#lf-type").value,
            period: end && end !== start ? `${start} ~ ${end}` : start,
            reason: $("#lf-reason").value.trim(),
            status: $("#lf-status").value
          });
          save(); closeModal(); renderPage(); toast("请假已登记", "ok");
        },
        "add-homework-assignment": openHomeworkAssignmentModal,
        "save-homework-assignment": () => {
          const content = $("#ha-content").value.trim();
          if (!content) { toast("请填写作业内容", "danger"); return; }
          state.homeworkAssignments.push({
            id: uid(), subject: $("#ha-subject").value, content,
            assignDate: $("#ha-assign").value || todayKey(),
            dueDate: $("#ha-due").value || "",
            submitted: 0,
            total: Math.max(1, Number($("#ha-total").value) || state.students.length || 1)
          });
          save(); closeModal(); renderPage(); toast("作业已布置", "ok");
        },
        "save-assignment-submitted": () => {
          const a = (state.homeworkAssignments || []).find((x) => x.id === actionBtn.dataset.assignmentId);
          if (a) {
            a.submitted = clamp(Math.round(Number($("#ha-submitted").value) || 0), 0, a.total || Infinity);
            save(); closeModal(); renderPage(); toast("提交数已更新", "ok");
          }
        },
        "export-students-csv": () => {
          exportCsv(`学生名单-${todayKey()}.csv`,
            ["学号", "姓名", "性别", "生日", "组长", "父亲", "父亲电话", "母亲", "母亲电话", "家庭住址", "备注"],
            state.students.map((s) => [s.no, s.name, s.gender, s.birth, s.leader ? "是" : "", s.father, s.fPhone, s.mother, s.mPhone, s.address, s.note]));
        },
        "export-grades-csv": () => {
          const subjects = state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS;
          const g = gradeStats();
          exportCsv(`成绩-${todayKey()}.csv`,
            ["姓名", ...subjects, "总分", "平均分"],
            g.rows.map((r) => [r.name, ...subjects.map((s) => r.scores[s] ?? ""), r.total, round1(r.avg)]));
        },
        "export-talks": exportTalksTxt,
        "export-leave-notes": exportLeaveNotesTxt,
        "export-student-report": () => {
          if (actionBtn.dataset.studentId) exportStudentReport(actionBtn.dataset.studentId);
        },
        "config-seats": openSeatsModal,
        "shuffle-seats": shuffleSeats,
        "reset-seats": resetSeats,
        "reset-timetable": resetTimetable,
        "print-page": () => window.print(),
        "export-json": exportJson,
        "reset-data": () => {
          state = buildBlank();
          selectedIds.clear();
          save(); closeModal(); renderPage(); toast("数据已清空", "ok");
        },
        "load-demo": () => {
          state = buildDemo();
          selectedIds.clear();
          save(); closeModal(); renderPage(); toast("已载入示例数据", "ok");
        },
        "delete-selected": () => {
          const count = selectedIds.size;
          if (!count) return;
          confirmDialog(`确定删除选中的 ${count} 名学生？`, () => {
            state.students = state.students.filter((s) => !selectedIds.has(s.id));
            for (const k of Object.keys(state.seats.assignments)) {
              if (selectedIds.has(Number(state.seats.assignments[k]))) delete state.seats.assignments[k];
            }
            selectedIds.clear();
            save(); renderPage(); toast(`已删除 ${count} 名学生`, "ok");
          });
        },
        "save-student": () => {
          const id = $("#sf-id").value;
          const name = $("#sf-name").value.trim();
          if (!name) { toast("请填写姓名", "danger"); return; }
          const data = {
            no: Number($("#sf-no").value) || 1,
            name,
            gender: $("#sf-gender").value,
            birth: $("#sf-birth").value,
            leader: $("#sf-leader").checked,
            father: $("#sf-father").value.trim(),
            mother: $("#sf-mother").value.trim(),
            fPhone: $("#sf-fphone").value.trim(),
            mPhone: $("#sf-mphone").value.trim(),
            address: $("#sf-address").value.trim(),
            note: $("#sf-note").value.trim()
          };
          if (id) {
            Object.assign(studentById(id), data);
            toast("学生信息已更新", "ok");
          } else {
            const newId = Math.max(0, ...state.students.map((s) => s.id)) + 1;
            state.students.push({ id: newId, ...data });
            state.students.sort((a, b) => a.no - b.no);
            toast("学生已添加", "ok");
          }
          save(); closeModal(); renderPage();
        },
        "save-seat": () => {
          const key = actionBtn.dataset.seatKey;
          const sid = $("#seatSelect").value;
          for (const k of Object.keys(state.seats.assignments)) {
            if (String(state.seats.assignments[k]) === String(sid)) delete state.seats.assignments[k];
          }
          if (sid) state.seats.assignments[key] = Number(sid);
          else delete state.seats.assignments[key];
          save(); closeModal(); renderPage(); toast("座位已调整", "ok");
        },
        "save-subject": () => {
          const key = actionBtn.dataset.subjectKey;
          const [day, idx] = key.split("-");
          state.timetable.grid[day][Number(idx)] = $("#subjectSelect").value || "—";
          save(); closeModal(); renderPage(); toast("课程表已更新", "ok");
        },
        "save-period": () => {
          const idx = Number(actionBtn.dataset.periodIdx);
          const p = state.timetable.periods[idx];
          if (!p) return;
          p.name = $("#pt-name").value.trim() || p.name;
          p.time = $("#pt-time").value.trim() || p.time;
          save(); closeModal(); renderPage(); toast("时间已更新", "ok");
        },
        "save-grade": () => {
          const sid = Number($("#gs-student").value);
          const s = studentById(sid);
          if (!s) return;
          const scores = {};
          (state.gradeSubjects && state.gradeSubjects.length ? state.gradeSubjects : GRADE_SUBJECTS).forEach((subj) => {
            scores[subj] = clamp(Math.round(Number($(`#gs-${subj}`).value) || 0), 0, 100);
          });
          const existing = state.grades.rows.find((r) => r.name === s.name);
          if (existing) Object.assign(existing.scores, scores);
          else state.grades.rows.push({ name: s.name, scores });
          save(); closeModal(); renderPage(); toast("成绩已保存", "ok");
        },
        "save-notice": () => {
          const title = $("#nf-title").value.trim();
          if (!title) { toast("请填写标题", "danger"); return; }
          state.notices.unshift({
            id: uid(), title,
            type: $("#nf-type").value,
            date: $("#nf-date").value || todayKey(),
            content: $("#nf-content").value.trim(),
            published: $("#nf-published").checked
          });
          save(); closeModal(); renderPage(); toast("通知已保存", "ok");
        },
        "save-role": () => {
          const idx = Number($("#rf-index").value);
          const role = $("#rf-role").value.trim();
          const name = $("#rf-name").value.trim();
          const phone = $("#rf-phone").value.trim();
          const duty = $("#rf-duty").value.trim();
          if (idx < 0) {
            if (!role && !name) { toast("请填写职务或姓名", "danger"); return; }
            state.committee.push({ role, name, phone, duty, color: ROLE_COLORS[state.committee.length % ROLE_COLORS.length] });
          } else {
            const r = state.committee[idx];
            if (r) Object.assign(r, { role: role || r.role, name: name || r.name, phone: phone || r.phone, duty: duty || r.duty });
          }
          save(); closeModal(); renderPage(); toast("班委信息已更新", "ok");
        },
        "copy-notice": async () => {
          const ok = await copyText($("#pn-output").value);
          toast(ok ? "通知已复制" : "复制失败", ok ? "ok" : "danger");
        },
        "save-class": () => {
          state.classInfo.school = $("#cf-school").value.trim() || state.classInfo.school;
          state.classInfo.className = $("#cf-class").value.trim() || state.classInfo.className;
          state.classInfo.headTeacher = $("#cf-teacher").value.trim() || state.classInfo.headTeacher;
          state.classInfo.year = $("#cf-year").value.trim() || state.classInfo.year;
          save(); closeModal(); renderPage(); toast("班级信息已更新", "ok");
        },
        "save-duty": () => {
          const day = actionBtn.dataset.dutyDay;
          const d = state.duty.find((x) => x.day === day);
          if (!d) return;
          d.leader = $("#df-leader").value.trim() || d.leader;
          d.members = $("#df-members").value.split(/[,，、\s]+/).map((s) => s.trim()).filter(Boolean);
          save(); closeModal(); renderPage(); toast("值日组已更新", "ok");
        },
        "save-seats": () => {
          const newCols = clamp(Math.round(Number($("#st-cols").value) || state.seats.cols), 1, 12);
          const newRows = clamp(Math.round(Number($("#st-rows").value) || state.seats.rows), 1, 20);
          state.seats.cols = newCols;
          state.seats.rows = newRows;
          for (const k of Object.keys(state.seats.assignments)) {
            const [r, c] = k.split("-").map(Number);
            if (r > newRows || c > newCols) delete state.seats.assignments[k];
          }
          save(); closeModal(); renderPage(); toast("座位行列已更新", "ok");
        }
      };
      if (actions[action]) actions[action]();
      return;
    }

    const editStudent = e.target.closest("[data-edit-student]");
    if (editStudent) { openStudentModal(editStudent.dataset.editStudent); return; }

    const delStudent = e.target.closest("[data-del-student]");
    if (delStudent) {
      const s = studentById(delStudent.dataset.delStudent);
      if (s) {
        confirmDialog(`删除 ${s.name}？`, () => {
          state.students = state.students.filter((x) => x.id !== s.id);
          for (const k of Object.keys(state.seats.assignments)) {
            if (Number(state.seats.assignments[k]) === s.id) delete state.seats.assignments[k];
          }
          save(); renderPage(); toast("学生已删除", "ok");
        });
      }
      return;
    }

    const editSeat = e.target.closest("[data-edit-seat]");
    if (editSeat) {
      if (Date.now() >= suppressSeatClickUntil) openSeatModal(editSeat.dataset.editSeat);
      return;
    }

    const editSubject = e.target.closest("[data-edit-subject]");
    if (editSubject) { openSubjectModal(editSubject.dataset.editSubject); return; }

    const editPeriod = e.target.closest("[data-edit-period]");
    if (editPeriod) { openPeriodModal(editPeriod.dataset.editPeriod); return; }

    const profileBtn = e.target.closest("[data-student-profile]");
    if (profileBtn) { openStudentProfile(profileBtn.dataset.studentProfile); return; }

    const editAssignment = e.target.closest("[data-edit-assignment]");
    if (editAssignment) { openAssignmentSubmittedModal(editAssignment.dataset.editAssignment); return; }

    const delViolation = e.target.closest("[data-del-violation]");
    if (delViolation) {
      confirmDialog("删除这条违纪记录？", () => {
        state.violations = state.violations.filter((v) => v.id !== delViolation.dataset.delViolation);
        save(); renderPage(); toast("已删除", "ok");
      });
      return;
    }

    const delTalk = e.target.closest("[data-del-talk]");
    if (delTalk) {
      confirmDialog("删除这条谈话记录？", () => {
        state.talks = state.talks.filter((t) => t.id !== delTalk.dataset.delTalk);
        save(); renderPage(); toast("已删除", "ok");
      });
      return;
    }

    const delWork = e.target.closest("[data-del-work]");
    if (delWork) {
      confirmDialog("删除这条工作记录？", () => {
        state.works = state.works.filter((w) => w.id !== delWork.dataset.delWork);
        save(); renderPage(); toast("已删除", "ok");
      });
      return;
    }

    const delLeave = e.target.closest("[data-del-leave]");
    if (delLeave) {
      confirmDialog("删除这条请假记录？", () => {
        state.attendance.leaves = state.attendance.leaves.filter((l) => l.id !== delLeave.dataset.delLeave);
        save(); renderPage(); toast("已删除", "ok");
      });
      return;
    }

    const delAssignment = e.target.closest("[data-del-assignment]");
    if (delAssignment) {
      confirmDialog("删除这项作业？", () => {
        state.homeworkAssignments = state.homeworkAssignments.filter((a) => a.id !== delAssignment.dataset.delAssignment);
        save(); renderPage(); toast("已删除", "ok");
      });
      return;
    }

    const removeSubject = e.target.closest("[data-remove-subject]");
    if (removeSubject) {
      const idx = Number(removeSubject.dataset.removeSubject);
      if ((state.gradeSubjects || []).length <= 1) { toast("至少保留一个科目", "danger"); return; }
      state.gradeSubjects.splice(idx, 1);
      save(); openSubjectsModal(); toast("科目已移除", "ok");
      return;
    }

    const editRole = e.target.closest("[data-edit-role]");
    if (editRole) { openRoleModal(Number(editRole.dataset.editRole)); return; }

    const delRole = e.target.closest("[data-del-role]");
    if (delRole) {
      const idx = Number(delRole.dataset.delRole);
      const r = state.committee[idx];
      if (r) {
        confirmDialog(`删除班委“${r.role || r.name}”？`, () => {
          state.committee.splice(idx, 1);
          save(); renderPage(); toast("班委已删除", "ok");
        });
      }
      return;
    }

    const editDuty = e.target.closest("[data-edit-duty]");
    if (editDuty) { openDutyModal(editDuty.dataset.editDuty); return; }

    const delNotice = e.target.closest("[data-notice-del]");
    if (delNotice) {
      state.notices = state.notices.filter((n) => n.id !== delNotice.dataset.noticeDel);
      save(); renderPage(); toast("通知已删除", "ok");
      return;
    }

    const toggleNotice = e.target.closest("[data-notice-toggle]");
    if (toggleNotice) {
      const n = state.notices.find((x) => x.id === toggleNotice.dataset.noticeToggle);
      if (n) { n.published = !n.published; save(); renderPage(); toast(n.published ? "已发布" : "已转为草稿", "ok"); }
      return;
    }

    const delMemo = e.target.closest("[data-memo-del]");
    if (delMemo) {
      state.memos = state.memos.filter((m) => m.id !== delMemo.dataset.memoDel);
      save(); renderPage(); toast("备忘已删除", "ok");
      return;
    }

    const copyPhone = e.target.closest("[data-copy-phone]");
    if (copyPhone) {
      copyText(copyPhone.dataset.copyPhone).then((ok) => toast(ok ? "电话已复制" : "复制失败", ok ? "ok" : "danger"));
      return;
    }

    const att = e.target.closest("[data-att]");
    if (att) {
      const key = att.dataset.att;
      const delta = Number(att.dataset.delta);
      state.attendance.today[key] = clamp((state.attendance.today[key] || 0) + delta, 0, state.students.length);
      save(); renderPage(); toast("考勤已更新", "ok");
      return;
    }

    const riMode = e.target.closest("[data-ri-mode]");
    if (riMode) {
      rosterImportMode = riMode.dataset.riMode;
      $$(".seg-opt").forEach((b) => b.classList.toggle("is-active", b.dataset.riMode === rosterImportMode));
      return;
    }

    if (e.target.closest("#menuBtn")) {
      $("#sidebar").classList.toggle("open");
      $("#sidebarMask").classList.toggle("show");
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "talkFilter") {
      talkFilter = e.target.value;
      renderPage();
      return;
    }

    const selStudent = e.target.closest("[data-select-student]");
    if (selStudent) {
      const id = Number(selStudent.dataset.selectStudent);
      if (selStudent.checked) selectedIds.add(id);
      else selectedIds.delete(id);
      renderPage();
      return;
    }

    const selAll = e.target.closest("[data-select-all]");
    if (selAll) {
      const list = filteredStudents();
      if (selAll.checked) list.forEach((s) => selectedIds.add(s.id));
      else list.forEach((s) => selectedIds.delete(s.id));
      renderPage();
      return;
    }

    const todo = e.target.closest("[data-todo-id]");
    if (todo) {
      const t = state.todos.find((x) => x.id === todo.dataset.todoId);
      if (t) { t.done = todo.checked; save(); renderPage(); }
      return;
    }

    const memo = e.target.closest("[data-memo-id]");
    if (memo) {
      const m = state.memos.find((x) => x.id === memo.dataset.memoId);
      if (m) { m.done = memo.checked; save(); renderPage(); }
      return;
    }

    const task = e.target.closest("[data-task]");
    if (task) {
      const d = state.duty.find((x) => x.day === task.dataset.day);
      if (d && d.tasks[task.dataset.taskId] != null) {
        d.tasks[task.dataset.taskId] = task.checked;
        save(); renderPage();
      }
      return;
    }

    const grade = e.target.closest("[data-grade-name]");
    if (grade) {
      const r = state.grades.rows.find((x) => x.name === grade.dataset.gradeName);
      if (r) {
        r.scores[grade.dataset.gradeSubject] = clamp(Math.round(Number(grade.value) || 0), 0, 100);
        save(); renderPage();
      }
      return;
    }

    const importFile = e.target.closest("#importFile");
    if (importFile) {
      const file = importFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.students)) throw new Error("bad data");
          state = parsed;
          save(); closeModal(); renderPage(); toast("数据已导入", "ok");
        } catch (err) {
          toast("导入失败：文件格式不正确", "danger");
        }
      };
      reader.readAsText(file);
      return;
    }

    const riFile = e.target.closest("#ri-file");
    if (riFile) {
      const file = riFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const ta = $("#ri-paste");
        if (ta) { ta.value = reader.result; updateRosterPreview(); }
      };
      reader.readAsText(file);
      return;
    }

    if (e.target.id === "pn-template" || e.target.id === "pn-teacher") {
      generateParentNotice();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "globalSearch") {
      searchQuery = e.target.value;
      if (activeTab !== "roster" && activeTab !== "parents") setTab("roster");
      else renderPage();
    }
    if (e.target.id === "ri-paste") updateRosterPreview();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("#modalRoot").innerHTML) closeModal();
      else closeSidebar();
    }
  });

  document.addEventListener("submit", (e) => e.preventDefault());

  function init() {
    fillIcons();
    const now = new Date();
    const week = ["日", "一", "二", "三", "四", "五", "六"][now.getDay()];
    $("#dateMain").textContent = `${now.getMonth() + 1}月${now.getDate()}日 · 星期${week}`;
    const openDay = new Date(2026, 8, 1);
    const inSession = now >= openDay && now < new Date(2027, 1, 28);
    $("#dateSub").textContent = inSession ? "2026-2027 学年第一学期" : "新学期准备期";
    renderPage();
  }

  init();
})();
