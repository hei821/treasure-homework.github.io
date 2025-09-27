const output = document.getElementById('story');
const stepEl = document.getElementById('step');
const startBtn = document.getElementById('startBtn');

// 模拟延时
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 打字机效果
async function typeText(element, text, speed = 60) {
  element.textContent = '';
  for (let i = 0; i < text.length; i++) {
    element.textContent += text[i];
    await new Promise(resolve => setTimeout(resolve, speed));
  }
}

// 步骤描述数组（用于显示当前是哪一步）
const steps = [
  "🤪酒是失意者的功能饮料",
  "😅酒馆这么多人为啥就给我？",
  "🤔要为了一个不知真假的地图冒险吗？",
  "😱前面看起来很危险，未知的恐惧真是令人战栗...",
  "😎我这么努力，一定会有回报的！",
  "🤩终于，我做到了！",
  "🤯世上还是骗子多啊..."
];

class TreasureMap {
  static getInitialClue() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("你走进一家酒馆。“年轻人，想来一场刺激的冒险吗？地图标注的尽头，有宝物在等你哦~”酒馆里，一个乞丐递给了你一张地图🗺️。");
      }, 1000);
    });
  }

  static decodeAncientScript(clue) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const random = Math.random();
        if (random < 0.2) {
          reject("你觉得乞丐是骗子，扔掉了地图。可后来你无数次想起这件事，都会喃喃自语：“如果我没有扔掉地图会怎么样...”");
        }
        resolve("你选择相信乞丐，跟随着地图指引，来到了一片神秘森林前...");
      }, 1500);
    });
  }

  static searchTemple(location) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const random = Math.random();
        if (random < 0.4) { // 40% 概率失败
          reject("你因为对未知的森林感到恐惧，选择回酒馆继续喝酒。很多年后你还是会忍不住想，如果那天我没有放弃会怎么样");
        }
        resolve("你觉得已经没有什么可以再失去，坚毅地走进森林...");
      }, 2000);
    });
  }

  static openTreasureBox() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("终于，你到达了地图标记的重点，那里只有一个石碑。你走近眼前的石碑，看着上面的字泪流满面...石碑上面写着，这里什么都没有，除了你被骗的愤怒");
      }, 1000);
    });
  }
}

// 主冒险流程
async function startAdventure() {
  try {
    startBtn.disabled = true;
    let stepIndex = 0;

    const clue = await TreasureMap.getInitialClue();
    await updateStep(++stepIndex); // 第1步
    await typeText(output, clue);

    await updateStep(++stepIndex); // 第2步
    await typeText(output, "\n\n 你在思考要不要相信这个乞丐...");
    await wait(1000);
    

    await updateStep(++stepIndex); // 第3步
    const location = await TreasureMap.decodeAncientScript(clue);
    await typeText(output,location);

    await updateStep(++stepIndex); // 第4步
    const box = await TreasureMap.searchTemple(location);
    await typeText(output,box);

    await updateStep(++stepIndex); // 第5步
    await typeText(output, "\n\n 一路上困难重重，你坚持不懈，勇往直前...");
    const treasure = await TreasureMap.openTreasureBox();

    await updateStep(++stepIndex); // 第6步
    await typeText(output, "\n\n " + treasure);
    await updateStep(++stepIndex);

  } catch (error) {
    await typeText(output, "\n\n结局：" + error);
  } finally {
    startBtn.disabled = false;
    startBtn.textContent = '🔄 重新冒险';
  }
}

// 更新当前步骤 UI
async function updateStep(index) {
  const stepText = `你的内心独白： ${steps[index - 1]}`;
  stepEl.textContent = stepText;
  await wait(500); // 短暂停顿，增强步骤感
}

// 绑定按钮
startBtn.addEventListener('click', startAdventure);