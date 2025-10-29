function play(userChoice) {
  const choices = ["가위", "바위", "보"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  if (userChoice === computerChoice) {
    result = "🤝 비겼어요!";
  } else if (
    (userChoice === "가위" && computerChoice === "보") ||
    (userChoice === "바위" && computerChoice === "가위") ||
    (userChoice === "보" && computerChoice === "바위")
  ) {
    result = "🎉 당신이 이겼어요!";
  } else {
    result = "😢 당신이 졌어요...";
  }

  document.getElementById("result").innerHTML =
    `당신: ${userChoice} <br> 컴퓨터: ${computerChoice} <br><strong>${result}</strong>`;
}

