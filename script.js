function judgeFood() {
  const food = document.getElementById("foodInput").value;
  let score;
  let message;
  let imageSrc;

  if (food === "エビフライ") {
    score = 90;
    message = "豪華！！";
    imageSrc = "food_ebi_fry_set.png";
  } else if (food === "ハンバーグ") {
    score = 95;
    message = "大人気メニュー！";
    imageSrc = "hamburg.png";
  } else if (food === "サラダ") {
    score = 70;
    message = "健康的！";
    imageSrc = "food_vegetable_sald.png";
  } else if (food === "カレー") {
    score = 100;
    message = "飲み物！";
    imageSrc = "syokuji_curry_kaigun.png";
  } else if (food === "麻婆豆腐") {
    score = 85;
    message = "辛ければ辛いほど美味しい！";
    imageSrc = "food_ma-bo-nasu.png";
  } else if (food === "オムライス") {
    score = 90;
    message = "子供から大人まで！";
    imageSrc = "food_omurice.png";
  } else if (food === "カツ丼") {
    score = 100;
    message = "勝負の前のゲン担ぎ";
    imageSrc = "food_katsudon.png";
  } else if (food === "チャーハン") {
    score = 80;
    message = "ホイホイチャーハン！";
    imageSrc = "cha-han2_kani.png";

  } else {
    score = 60;
    message = "普通かも";
    imageSrc = "okazu_noseru.png";
  }

  document.getElementById("score").innerText = "スコア: " + score + "点";
  document.getElementById("message").innerText = message;
  document.getElementById("foodImage").src = imageSrc;
}