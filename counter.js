import {
  FilesetResolver,
  PoseLandmarker
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22/vision_bundle.mjs";

export function initCounter() {
  const panel = document.querySelector("#counterPanel");
  const video = document.querySelector("#cameraVideo");
  const status = document.querySelector("#cameraStatus");
  const repText = document.querySelector("#repCount");
  const timeText = document.querySelector("#elapsedTime");
  const caloriesText = document.querySelector("#calories");
  const setText = document.querySelector("#setNumber");
  const exerciseText = document.querySelector("#counterExercise");

  let landmarker = null;
  let stream = null;
  let animationId = null;
  let activeItem = null;
  let currentExerciseKey = "";

  let setNumber = 1;
  let reps = 0;
  let isLowPosition = false;
  let lastVideoTime = -1;

  // เวลาทำงานสะสมทั้งรอบ และเวลาเฉพาะเซ็ตปัจจุบัน
  let totalActiveMs = 0;
  let setActiveMs = 0;
  let segmentStartedAt = null;

  function getAngle(a, b, c) {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) -
      Math.atan2(a.y - b.y, a.x - b.x);

    let degrees = Math.abs(radians * 180 / Math.PI);
    if (degrees > 180) degrees = 360 - degrees;
    return degrees;
  }

  function isVisible(point) {
    return (point.visibility ?? 1) > 0.55;
  }

  function getPoseAngle(landmarks, counterType) {
    let points;

    if (counterType === "knee") {
      points = [[23, 25, 27], [24, 26, 28]];
    } else if (counterType === "hip") {
      points = [[11, 23, 25], [12, 24, 26]];
    } else {
      points = [[11, 13, 15], [12, 14, 16]];
    }

    for (const [a, b, c] of points) {
      if (
        isVisible(landmarks[a]) &&
        isVisible(landmarks[b]) &&
        isVisible(landmarks[c])
      ) {
        return getAngle(landmarks[a], landmarks[b], landmarks[c]);
      }
    }

    return null;
  }

  async function getLandmarker() {
    if (landmarker) return landmarker;

    status.textContent = "กำลังเตรียมระบบตรวจจับท่าทาง…";

    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22/wasm"
    );

    landmarker = await PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task"
      },
      runningMode: "VIDEO",
      numPoses: 1
    });

    return landmarker;
  }

  function commitActiveTime(now = performance.now()) {
    if (segmentStartedAt !== null) {
      const elapsed = Math.max(0, now - segmentStartedAt);
      totalActiveMs += elapsed;
      setActiveMs += elapsed;
      segmentStartedAt = null;
    }
  }

  function updateDisplay(now = performance.now()) {
    const weight =
      Number(document.querySelector("#bodyWeight").value) || 60;

    const runningMs = segmentStartedAt === null
      ? 0
      : Math.max(0, now - segmentStartedAt);

    const currentSetMs = setActiveMs + runningMs;
    const workoutMs = totalActiveMs + runningMs;

    // ค่าประมาณจากน้ำหนักตัวและเวลาที่ออกกำลังกาย
    const met = 4.5;
    const kcal = met * 3.5 * weight / 200 * (workoutMs / 60000);

    const seconds = Math.floor(currentSetMs / 1000);

    setText.textContent = setNumber;
    repText.textContent = reps;
    timeText.textContent =
      `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    caloriesText.textContent = kcal.toFixed(1);
  }

  function detectFrame() {
    if (!stream || video.readyState < 2) {
      animationId = requestAnimationFrame(detectFrame);
      return;
    }

    const now = performance.now();

    if (video.currentTime !== lastVideoTime && landmarker) {
      lastVideoTime = video.currentTime;

      const result = landmarker.detectForVideo(video, now);
      const landmarks = result.landmarks?.[0];

      if (activeItem?.mode === "time") {
        status.textContent = "กำลังจับเวลาออกกำลังกาย";
      } else if (landmarks && activeItem?.counter) {
        const value = getPoseAngle(landmarks, activeItem.counter);

        if (value === null) {
          status.textContent = "ขยับให้กล้องเห็นแขน ลำตัว หรือขาชัดเจน";
        } else {
          status.textContent =
            "กล้องกำลังตรวจจับท่าทาง — หันด้านข้างให้เห็นการเคลื่อนไหว";

          const lowThreshold =
            activeItem.counter === "elbow" ? 75 : 105;
          const highThreshold =
            activeItem.counter === "elbow" ? 145 : 155;

          if (value < lowThreshold) {
            isLowPosition = true;
          } else if (value > highThreshold && isLowPosition) {
            reps++;
            isLowPosition = false;
          }
        }
      } else {
        status.textContent = "ท่านี้ไม่รองรับการนับครั้งอัตโนมัติจากกล้อง";
      }
    }

    updateDisplay(now);
    animationId = requestAnimationFrame(detectFrame);
  }

  async function start() {
    if (!activeItem) {
      status.textContent = "เลือกท่าจากรายการแนะนำก่อนครับ";
      return;
    }

    try {
      await getLandmarker();

      if (!stream) {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false
        });
        video.srcObject = stream;
      }

      await video.play();

      if (segmentStartedAt === null) {
        segmentStartedAt = performance.now();
      }

      cancelAnimationFrame(animationId);
      detectFrame();
    } catch (error) {
      status.textContent =
        "เปิดกล้องไม่ได้ กรุณาอนุญาตกล้องและเปิดเว็บผ่าน HTTPS";
      console.error(error);
    }
  }

  function stopCamera(message) {
    commitActiveTime();
    cancelAnimationFrame(animationId);

    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      stream = null;
    }

    video.srcObject = null;
    status.textContent = message;
    updateDisplay();
  }

  function open(item, plan, equipmentName) {
    const exerciseKey = item.id || item.name;

    // เก็บเวลาของท่าเดิมก่อนเปลี่ยนท่า แต่แคลอรียังคงสะสม
    commitActiveTime();

    if (exerciseKey !== currentExerciseKey) {
      activeItem = item;
      currentExerciseKey = exerciseKey;
      setNumber = 1;
      reps = 0;
      setActiveMs = 0;
      isLowPosition = false;
    } else {
      activeItem = item;
    }

    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });

    exerciseText.textContent =
      `ท่า: ${item.name} · อุปกรณ์: ${equipmentName} · ระดับ${plan.name}`;

    updateDisplay();
    start();
  }

  document.querySelector("#startCamera").addEventListener("click", start);

  document.querySelector("#nextSet").addEventListener("click", () => {
    if (!activeItem) {
      status.textContent = "เลือกท่าจากรายการแนะนำก่อนครับ";
      return;
    }

    commitActiveTime();

    setNumber++;
    reps = 0;
    setActiveMs = 0;
    isLowPosition = false;

    if (stream) {
      segmentStartedAt = performance.now();
      status.textContent = `เริ่มเซ็ตที่ ${setNumber}`;
    } else {
      status.textContent =
        `พร้อมเริ่มเซ็ตที่ ${setNumber} กด “เริ่ม / ทำต่อ”`;
    }

    updateDisplay();
  });

  document.querySelector("#stopCamera").addEventListener("click", () => {
    stopCamera("หยุดชั่วคราวแล้ว — แคลอรีสะสมยังคงอยู่");
  });

  document.querySelector("#endWorkout").addEventListener("click", () => {
    stopCamera("จบการออกกำลังกายแล้ว — แสดงแคลอรีสะสมโดยประมาณ");
  });

  document.querySelector("#resetWorkout").addEventListener("click", () => {
    stopCamera("เริ่มรอบใหม่ได้โดยเลือกท่า แล้วกดเริ่มนับด้วยกล้อง");

    activeItem = null;
    currentExerciseKey = "";
    setNumber = 1;
    reps = 0;
    setActiveMs = 0;
    totalActiveMs = 0;
    isLowPosition = false;

    updateDisplay();
  });

  return { open };
}
