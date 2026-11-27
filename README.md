# 玩咖 WANT CAR

元米行銷有限公司的汽車主題 H5 小遊戲大廳。目前預覽網址是 <https://wantcar-games.vercel.app>（同一專案也有 <https://wantcar-games-hanfours-projects.vercel.app>）。**尚未**把 `wantcar.autos` 指到這個專案，也還沒申請 AdSense。Vercel 專案尚未連結 GitHub（團隊帳號對本倉庫沒有寫入權限），之後要更新預覽站需再部署一次，或先把 Vercel GitHub App 裝到 Yuanmi-dev。

- 玩車： [穩當路試](games/wendang-lushi/)（遊戲在 [`/play/wendang-lushi/`](play/wendang-lushi/)）
- 休閒： [白雞跳跳 v0.2](games/baiji-tiaotiao/)（遊戲在 [`/play/baiji-tiaotiao/`](play/baiji-tiaotiao/)）

遊戲建置是從公開示範庫複製進來的，說明見 [`docs/THIRD-PARTY.md`](docs/THIRD-PARTY.md)。請用一般 commit 推送，不要 force push。不要改 `car-news-ai`、不要動 GoDaddy／DNS，也不要接 `yuanmi.tw` 或 `miilink.net`。

舊汽車新聞路徑（例如 `/{year}/{month}/...`、`/category/`、`/clubs/`、`/api/` 等）在 `vercel.json` 設為 HTTP 410。

本機預覽：

```bash
python3 -m http.server 8000
```

然後開啟 <http://localhost:8000/>。
