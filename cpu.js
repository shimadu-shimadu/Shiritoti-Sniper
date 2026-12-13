function cpuAnswer() {
    if (document.getElementById("GameScreen").hidden) return;
    if (currentTurn !== "CPU") return;

    const candidates = dictionary.filter(word =>
        validateWord(word) === ""
    );

    console.log(currentLetter, candidates);

    if (candidates.length === 0) {
        finishGame("CPUがギブアップ！ あなたの勝ち！");
        return;
    }

    const word = candidates[
        Math.floor(Math.random() * candidates.length)
    ];

    submitWord(word);
}