import { initCounter } from "./counter.js";

const equipmentByPlace = {
  home: [
    { id: "situp", name: "อุปกรณ์ซิตอัป", icon: "🏋️", cell: [0, 0] },
    { id: "battle", name: "Battle rope", icon: "〰️", cell: [1, 0] },
    { id: "mat", name: "เสื่อโยคะ", icon: "🧘", cell: [2, 0] },
    { id: "dumbbell", name: "ดัมเบล", icon: "🏋️", cell: [3, 0] },
    { id: "band", name: "ยางยืดออกกำลังกาย", icon: "〰️", cell: [0, 1] },
    { id: "jump", name: "เชือกกระโดด", icon: "⏱️", cell: [1, 1] },
    { id: "abroller", name: "ลูกกลิ้งหน้าท้อง", icon: "🔵", cell: [2, 1] },
    { id: "pullup", name: "บาร์โหน", icon: "🙌", cell: [3, 1] },
    { id: "ball", name: "ลูกบอลออกกำลังกาย", icon: "⚽", cell: [0, 2] },
    { id: "bike", name: "จักรยานอยู่กับที่", icon: "🚴", cell: [1, 2] },
    { id: "treadmill", name: "ลู่วิ่ง", icon: "🏃", cell: [2, 2] },
    { id: "stepper", name: "สเต็ปเปอร์", icon: "🦵", cell: [3, 2] },
    { id: "bench", name: "ม้านั่งออกกำลังกาย", icon: "🪑", cell: [0, 3] },
    { id: "barbell", name: "บาร์เบลและแผ่นน้ำหนัก", icon: "🏋️", cell: [1, 3] },
    { id: "kettlebell", name: "เคตเทิลเบล", icon: "🏋️", cell: [2, 3] },
    { id: "body", name: "ไม่ใช้อุปกรณ์", icon: "🤸", cell: [3, 3] }
  ],

  gym: [
    { id: "dumbbell", name: "ดัมเบล", icon: "🏋️" },
    { id: "barbell", name: "บาร์เบลและแผ่นน้ำหนัก", icon: "🏋️" },
    { id: "bench", name: "ม้านั่งออกกำลังกาย", icon: "🪑" },
    { id: "cable", name: "เครื่องเคเบิล", icon: "🔩" },
    { id: "lat", name: "เครื่องดึงหลัง", icon: "💪" },
    { id: "chest", name: "เครื่องดันอก", icon: "🏋️" },
    { id: "legpress", name: "เครื่องเลกเพรส", icon: "🦵" },
    { id: "legcurl", name: "เครื่องบริหารขา", icon: "🦵" },
    { id: "smith", name: "เครื่องสมิท", icon: "🏋️" },
    { id: "pullup", name: "บาร์โหน", icon: "🙌" },
    { id: "kettlebell", name: "เคตเทิลเบล", icon: "🏋️" },
    { id: "battle", name: "Battle rope", icon: "〰️" },
    { id: "mat", name: "เสื่อออกกำลังกาย", icon: "🧘" },
    { id: "bike", name: "จักรยานออกกำลังกาย", icon: "🚴" },
    { id: "treadmill", name: "ลู่วิ่ง", icon: "🏃" }
  ]
};

// mode ใช้ "reps" สำหรับนับครั้ง และ "time" สำหรับจับเวลา
// counter ใช้ระบุชนิดการเคลื่อนไหวที่กล้องจะตรวจจับ
const exercises = [
  { gear:"situp", name:"ซิตอัปกับอุปกรณ์", target:"หน้าท้อง", muscles:"หน้าท้อง", mode:"reps", counter:"hip" },
  { gear:"situp", name:"ยกเข่าเข้าหาลำตัว", target:"หน้าท้อง", muscles:"หน้าท้องและสะโพก", mode:"reps", counter:"hip" },
  { gear:"battle", name:"แกว่ง Battle rope", target:"แขน", muscles:"ไหล่ แขน และแกนกลางลำตัว", mode:"time" },
  { gear:"battle", name:"สควอตพร้อมแกว่งเชือก", target:"ขา", muscles:"ขา ก้น และไหล่", mode:"reps", counter:"knee" },

  { gear:"mat", name:"แพลงก์บนเสื่อ", target:"หน้าท้อง", muscles:"หน้าท้องและแกนกลางลำตัว", mode:"time" },
  { gear:"mat", name:"กลูตบริดจ์บนเสื่อ", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"hip" },
  { gear:"mat", name:"ยกขานอนตะแคง", target:"ขา", muscles:"ต้นขาด้านข้าง", mode:"reps", counter:"knee" },

  { gear:"dumbbell", name:"ดัมเบลฟลอร์เพรส", target:"อก", muscles:"อกและแขนหลัง", mode:"reps", counter:"elbow" },
  { gear:"dumbbell", name:"ดัมเบลโรว์", target:"หลัง", muscles:"หลังส่วนบน", mode:"reps", counter:"elbow" },
  { gear:"dumbbell", name:"ดัมเบลโอเวอร์เฮดเพรส", target:"ไหล่", muscles:"ไหล่", mode:"reps", counter:"elbow" },
  { gear:"dumbbell", name:"ดัมเบลเคิร์ล", target:"แขน", muscles:"หน้าแขน", mode:"reps", counter:"elbow" },
  { gear:"dumbbell", name:"ดัมเบลสควอต", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },
  { gear:"dumbbell", name:"ดัมเบลฮิปทรัสต์", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"hip" },

  { gear:"band", name:"ยางยืดดันอก", target:"อก", muscles:"อกและแขนหลัง", mode:"reps", counter:"elbow" },
  { gear:"band", name:"ยางยืดโรว์", target:"หลัง", muscles:"หลังและปีก", mode:"reps", counter:"elbow" },
  { gear:"band", name:"ยางยืดเคิร์ล", target:"แขน", muscles:"หน้าแขน", mode:"reps", counter:"elbow" },
  { gear:"band", name:"สควอตใช้ยางยืด", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },

  { gear:"jump", name:"กระโดดเชือก", target:"ขา", muscles:"น่องและต้นขา", mode:"time" },
  { gear:"abroller", name:"กลิ้งลูกกลิ้งหน้าท้อง", target:"หน้าท้อง", muscles:"หน้าท้องและแกนกลางลำตัว", mode:"reps", counter:"elbow" },
  { gear:"pullup", name:"ดึงข้อหรือโหนบาร์", target:"หลัง", muscles:"หลังและแขน", mode:"reps", counter:"elbow" },
  { gear:"ball", name:"ครันช์บนลูกบอล", target:"หน้าท้อง", muscles:"หน้าท้อง", mode:"reps", counter:"hip" },
  { gear:"ball", name:"กลูตบริดจ์วางเท้าบนลูกบอล", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"hip" },

  { gear:"bike", name:"ปั่นจักรยานอยู่กับที่", target:"ขา", muscles:"ต้นขาและน่อง", mode:"time" },
  { gear:"treadmill", name:"เดินหรือวิ่งบนลู่วิ่ง", target:"ขา", muscles:"ขาและก้น", mode:"time" },
  { gear:"stepper", name:"ก้าวขึ้นสเต็ปเปอร์", target:"ขา", muscles:"ต้นขาและก้น", mode:"time" },

  { gear:"bench", name:"ดัมเบลเบนช์เพรส", target:"อก", muscles:"อกและแขนหลัง", mode:"reps", counter:"elbow" },
  { gear:"bench", name:"ฮิปทรัสต์พิงม้านั่ง", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"hip" },
  { gear:"barbell", name:"บาร์เบลสควอต", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },
  { gear:"barbell", name:"บาร์เบลโรว์", target:"หลัง", muscles:"หลังส่วนบน", mode:"reps", counter:"elbow" },
  { gear:"kettlebell", name:"เคตเทิลเบลสควอต", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },
  { gear:"kettlebell", name:"เคตเทิลเบลโรว์", target:"หลัง", muscles:"หลังส่วนบน", mode:"reps", counter:"elbow" },

  { gear:"cable", name:"เคเบิลเคิร์ล", target:"แขน", muscles:"หน้าแขน", mode:"reps", counter:"elbow" },
  { gear:"cable", name:"เคเบิลโรว์", target:"หลัง", muscles:"หลังและปีก", mode:"reps", counter:"elbow" },
  { gear:"cable", name:"เคเบิลฟลาย", target:"อก", muscles:"หน้าอก", mode:"reps", counter:"elbow" },
  { gear:"lat", name:"Lat pulldown", target:"หลัง", muscles:"หลังและปีก", mode:"reps", counter:"elbow" },
  { gear:"chest", name:"เครื่องดันอก", target:"อก", muscles:"หน้าอกและแขนหลัง", mode:"reps", counter:"elbow" },
  { gear:"legpress", name:"เลกเพรส", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },
  { gear:"legpress", name:"เลกเพรสวางเท้าสูง", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"knee" },
  { gear:"legcurl", name:"เลกเคิร์ล", target:"ขา", muscles:"ต้นขาด้านหลัง", mode:"reps", counter:"knee" },
  { gear:"smith", name:"สมิทแมชชีนสควอต", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" },
  { gear:"smith", name:"สมิทแมชชีนเบนช์เพรส", target:"อก", muscles:"หน้าอกและแขนหลัง", mode:"reps", counter:"elbow" },

  { gear:"body", name:"วิดพื้น", target:"อก", muscles:"อก ไหล่ และแขนหลัง", mode:"reps", counter:"elbow" },
  { gear:"body", name:"ซูเปอร์แมน", target:"หลัง", muscles:"หลังและก้น", mode:"reps", counter:"hip" },
  { gear:"body", name:"แพลงก์", target:"หน้าท้อง", muscles:"หน้าท้องและแกนกลางลำตัว", mode:"time" },
  { gear:"body", name:"กลูตบริดจ์", target:"ก้น", muscles:"ก้นและต้นขาด้านหลัง", mode:"reps", counter:"hip" },
  { gear:"body", name:"สควอตน้ำหนักตัว", target:"ขา", muscles:"ต้นขาและก้น", mode:"reps", counter:"knee" }
];

const placeSelect = document.querySelector("#place");
const equipmentBox = document.querySelector("#equipment");
const results = document.querySelector("#results");

const counter = initCounter();

function renderEquipment() {
  equipmentBox.replaceChildren();
  results.textContent = "เลือกอุปกรณ์ ส่วนที่อยากฝึก และระดับความยาก แล้วกด “แนะนำท่า”";

  for (const item of equipmentByPlace[placeSelect.value]) {
    const card = document.createElement("label");
    card.className = "gear-card";

    if (item.cell) {
      const picture = document.createElement("div");
      picture.className = "gear-picture";

      const [column, row] = item.cell;
      picture.style.backgroundPosition =
        `${column * 100 / 3}% ${row * 100 / 3}%`;

      card.appendChild(picture);
    } else {
      const icon = document.createElement("div");
      icon.className = "gear-icon";
      icon.textContent = item.icon;
      card.appendChild(icon);
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "gear";
    checkbox.value = item.id;

    card.append(checkbox, document.createTextNode(` ${item.name}`));
    equipmentBox.appendChild(card);
  }
}

function getSelectedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)]
    .map(input => input.value);
}

function renderRecommendations() {
  results.replaceChildren();

  const selectedGear = getSelectedValues("gear");
  const selectedTargets = getSelectedValues("target");
  const level = document.querySelector('input[name="level"]:checked')?.value;

  if (!selectedGear.length || !selectedTargets.length) {
    results.textContent = "กรุณาเลือกอุปกรณ์และส่วนที่อยากฝึกก่อนครับ";
    return;
  }

  if (!level) {
    results.textContent = "กรุณาเลือกระดับความยากก่อนครับ";
    return;
  }

  const plans = {
    easy: { name: "ง่าย", sets: 2, reps: "8–10", seconds: 20, rest: 90 },
    medium: { name: "กลาง", sets: 3, reps: "10–12", seconds: 30, rest: 60 },
    hard: { name: "ยาก", sets: 3, reps: "12–15", seconds: 40, rest: 60 }
  };

  const plan = plans[level];

  const gearNames = {};
  Object.values(equipmentByPlace).flat().forEach(item => {
    gearNames[item.id] = item.name;
  });

  const matched = exercises.filter(item =>
    selectedGear.includes(item.gear) &&
    selectedTargets.includes(item.target)
  );

  if (!matched.length) {
    results.textContent = "ไม่พบท่าที่ตรงกับตัวเลือกนี้ ลองเลือกอุปกรณ์หรือส่วนอื่นเพิ่มครับ";
    return;
  }

  const intro = document.createElement("p");
  intro.textContent = `ท่าที่แนะนำสำหรับระดับ${plan.name}:`;
  results.appendChild(intro);

  matched.forEach(item => {
    const card = document.createElement("article");
    card.className = "exercise-card";

    const title = document.createElement("strong");
    title.textContent = item.name;

    const equipment = document.createElement("p");
    equipment.textContent = `อุปกรณ์: ${gearNames[item.gear] || "ไม่ใช้อุปกรณ์"}`;

    const muscles = document.createElement("p");
    muscles.textContent = `ฝึก${item.target} · กล้ามเนื้อหลัก: ${item.muscles}`;

    const dosage = document.createElement("p");
    dosage.textContent = item.mode === "time"
      ? `${plan.sets} เซต · เซตละ ${plan.seconds} วินาที · พัก ${plan.rest} วินาที`
      : `${plan.sets} เซต · เซตละ ${plan.reps} ครั้ง · พัก ${plan.rest} วินาที`;

    const video = document.createElement("a");
    video.href =
      "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(`${item.name} วิธีทำท่าที่ถูกต้อง`);
    video.target = "_blank";
    video.rel = "noopener";
    video.textContent = "▶ ดูวิดีโอแนะนำท่านี้";

    const cameraButton = document.createElement("button");
    cameraButton.type = "button";
    cameraButton.textContent = "เริ่มนับท่านี้ด้วยกล้อง";
    cameraButton.addEventListener("click", () => {
      counter.open(item, plan, gearNames[item.gear] || "ไม่ใช้อุปกรณ์");
    });

    card.append(title, equipment, muscles, dosage, video, cameraButton);
    results.appendChild(card);
  });
}

placeSelect.addEventListener("change", renderEquipment);
document.querySelector("#recommend").addEventListener("click", renderRecommendations);

renderEquipment();
