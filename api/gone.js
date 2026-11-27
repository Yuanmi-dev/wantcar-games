module.exports = function handler(req, res) {
  res.statusCode = 410;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  res.end(`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1014">
  <title>這篇內容已下線（410）｜玩咖 WANT CAR</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/css/site.css">
</head>
<body>
  <a class="skip" href="#main">跳到主要內容</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/" aria-label="玩咖 WANT CAR 回大廳">
        <span class="brand-mark">玩咖</span>
        <span class="brand-en">Want Car</span>
      </a>
    </div>
  </header>
  <main id="main">
    <div class="wrap gone">
      <p class="kicker">HTTP 410 Gone</p>
      <h1>這條舊路徑已經下線</h1>
      <p class="lede">你打開的網址屬於本網域先前的汽車新聞或舊站功能（例如舊文章、車款分類、社群或成員頁）。那些內容已經永久移除，不會再恢復，所以伺服器回傳 410，而不是暫時性的 404 或 503。</p>
      <p>玩咖現在是元米的 H5 小遊戲大廳。請改從下面進入：</p>
      <div class="actions">
        <a class="btn btn-primary" href="/">回遊戲大廳</a>
        <a class="btn btn-ghost" href="/games/wendang-lushi/">看穩當路試</a>
      </div>
    </div>
  </main>
</body>
</html>`);
};
