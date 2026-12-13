let dictionary = [];

async function loadDictionary() {
    const response = await fetch("./dictionary.json");
    dictionary = await response.json();
}

loadDictionary();

//画面切り替え。全部を隠して、選んだものだけ表示
function showScreen(screenId) {
    const screens = document.querySelectorAll("section");

    screens.forEach(screen => {
        screen.hidden = true;
    });

    document.getElementById(screenId).hidden = false;
}

//　設定
//難易度選択
let difficulty = "easy";

const difficultyButtons =
    document.querySelectorAll(".Difficulty");

difficultyButtons.forEach(button => {
    button.addEventListener("click", () => {
        difficulty = button.dataset.level;

        difficultyButtons.forEach(b => {
            b.classList.remove("selected");
        });

        button.classList.add("selected");
    });
});


//対戦
//ワード吹き出しの生成
function addBubble(word, turn) {
    const entry = document.createElement("div");

    entry.classList.add("Bubble");

    if (turn === "CPU") {
        entry.classList.add("CpuBubble");
    } else {
        entry.classList.add("PlayerBubble");
    }

    entry.textContent = word;
    chatHistory.appendChild(entry);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

//　手番管理
function updateTurn() {
    clearTimeout(cpuTimer);

    document.getElementById("Turn").textContent =
        currentTurn + "の番";

    wordInput.disabled = currentTurn === "CPU";
    document.getElementById("Answer").disabled =
        currentTurn === "CPU";

    if (currentTurn === "CPU") {
        cpuTimer = setTimeout(cpuAnswer, 1000);
    }

    document.getElementById("Message").textContent =
    currentLetter === "ん"
        ? "好きな文字から始めてください"
        : "「" + currentLetter + "」で始まる言葉";
}



//回答処理
function submitWord(word) {
    usedWords.add(word);
    
    addBubble(word, currentTurn);
    currentLetter = getLastLetter(word);

    if (currentTurn === "あなた" && currentLetter === cpuTarget) {
    finishGame("ヒット！あなたの勝ち！");
    return;
    }

    if (currentTurn === "CPU" && currentLetter === playerTarget) {
        finishGame("見抜かれた！あなたの負け");
        return;
    }

    currentTurn = currentTurn === "CPU"
        ? "あなた" : "CPU";

    updateTurn();


}

function playerAnswer() {
    if (currentTurn !== "あなた") return;

    const word = wordInput.value.trim();
    if (word === "") return;

    const error = validateWord(word);

    if (error !== "") {
        document.getElementById("Message").textContent = error;
        return;
    }

    wordInput.value = "";
    submitWord(word);
}



// 終了処置
function finishGame(result) {
    clearTimeout(cpuTimer);

    document.getElementById("Result").textContent = result;

    document.getElementById("ResultPlayerTarget")
        .textContent = playerTarget;

    document.getElementById("ResultCpuTarget")
        .textContent = cpuTarget;

    showScreen("ResultScreen");
}


//画面遷移スタートから設定
document.getElementById("StartSetting")
    .addEventListener("click", () => {
        showScreen("Setting");
    });


//五十音ダイアグラム
const letterDialog = document.getElementById("LetterDialog");

document.getElementById("LetterBox")
    .addEventListener("click", () => {
        letterDialog.showModal();
    });

const letters = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやXゆXよらりるれろわXXXん";

let playerTarget = "";

for (const letter of letters) {
    if (letter === "X") {
        letterDialog.appendChild(document.createElement("div"));
        continue;
    }

    const button = document.createElement("button");
    button.textContent = letter;

    button.addEventListener("click", () => {
        playerTarget = letter;
        document.getElementById("LetterBox").textContent = letter;
        letterDialog.close();
    });

    letterDialog.appendChild(button);
}

//画面遷移設定から対戦開始
let cpuTarget = "";
let currentTurn = "";
let currentLetter = "";

let cpuTimer = null;

const usedWords = new Set();

const validLetters = letters.replaceAll("X", "");

function randomLetter() {
    return validLetters[
        Math.floor(Math.random() * validLetters.length)
    ];
}

document.getElementById("GameStart")
    .addEventListener("click", () => {
        usedWords.clear();

        if (playerTarget === "") {
            alert("ターゲットを選んでください");
            return;
        }

        document.getElementById("PlayerTarget")
            .textContent = playerTarget;



        // CPUのターゲットを決定
        cpuTarget = randomLetter();

        // 開始文字を決定
        currentLetter = randomLetter();

        // 先攻・後攻を決定
        currentTurn = Math.random() < 0.5 ? "CPU" : "あなた";
        
        chatHistory.replaceChildren();
        wordInput.value = "";

        showScreen("GameScreen");
        updateTurn();

    });

//　対戦画面
const wordInput = document.getElementById("WordInput");
const chatHistory = document.getElementById("ChatHistory");

document.getElementById("Answer")
    .addEventListener("click", playerAnswer);


document.getElementById("GiveUp")
.addEventListener("click", () => {
    if (confirm("ギブアップして、戻りますか？")) {
        clearTimeout(cpuTimer);
        showScreen("Setting");
        }
    });

// 結果画面
// 再戦
document.getElementById("Retry")
    .addEventListener("click", () => {
        showScreen("Setting");
    });

// ホームに戻る
document.getElementById("ReturnHome")
    .addEventListener("click", () => {
        showScreen("StartScreen");
    });