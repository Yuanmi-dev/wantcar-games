# 玩咖 WANT CAR

汽車主題的瀏覽器小遊戲大廳。目前預覽網址是 <https://wantcar-games.vercel.app>（同一專案也有 <https://wantcar-games-hanfours-projects.vercel.app>）。**尚未**把 `wantcar.autos` 指到這個專案，也還沒申請 AdSense。

- 玩車： [穩當路試](games/wendang-lushi/)（遊戲在 [`/play/wendang-lushi/`](play/wendang-lushi/)）、[倒車入格](games/daoche-ruge/)、[換道閃車](games/huandao-shanche/)、[考照練習](games/kaozhao-lianxi/)、[綠燈放行](games/lvdeng-fangxing/)
- 休閒： [白雞跳跳 v0.2](games/baiji-tiaotiao/)（遊戲在 [`/play/baiji-tiaotiao/`](play/baiji-tiaotiao/)）、[端穩一杯](games/duan-wen-yibei/)、[疊樓高手](games/die-lou-gaoshou/)、[撈金魚](games/lao-jinyu/)
- 倒車入格、換道閃車、考照練習、端穩一杯、疊樓高手、綠燈放行、撈金魚的「開始玩」連到各自的 GitHub Pages 公開示範站。
- 最新消息： [news/](news/)

遊戲建置是從公開示範庫複製進來的，說明見 [`docs/THIRD-PARTY.md`](docs/THIRD-PARTY.md)。首頁輪播、遊戲卡片與詳情頁截圖都是實際遊戲畫面，不是繪製或 AI 生成的宣傳主視覺；紀錄見 [`docs/fal-images.md`](docs/fal-images.md)。

請先 `git pull --rebase`，再用一般 commit 推送，不要 force push。不要改 `car-news-ai`、不要動 GoDaddy／DNS，也不要接既有的其他正式網域。

Vercel 專案尚未連結 GitHub 自動部署（團隊帳號對本倉庫沒有寫入權限），更新預覽站需再部署一次。

舊汽車新聞路徑（例如 `/{year}/{month}/...`、`/category/`、`/clubs/`、`/api/` 等）在 `vercel.json` 設為 HTTP 410。

本機預覽：

```bash
python3 -m http.server 8000
```

然後開啟 <http://localhost:8000/>。
