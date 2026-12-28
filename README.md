# 遊戲群島 Playlands

原創策略桌遊合集，做成 PWA：可以安裝到手機主畫面、離線遊玩，支援 AI 對手與同機多人（熱座）。

## 遊戲

| 遊戲 | 路徑 | 說明 |
|---|---|---|
| 控股風雲 | `games/proxy-war/` | 股權策略：內線推理、搶董事會控股權，六季後身價最高者勝。支援線上連線。 |
| 失憶特工 | `games/blank-agents/` | 隱藏身分：看得到別人、看不到自己，推理身分後選對直升機撤離。支援線上連線。 |
| 無名信 | `games/unsigned/` | 匿名推理：互寄匿名信，從蠟封顏色找出寄件人，終刊一次清算。支援線上連線。 |
| 七日斷腸 | `games/seven-days/` | 勒索談判：公開下毒、秘密毒性，拿解藥換秘笈分，七天後分高者勝。支援線上連線。 |
| 財富自由之路 | `games/wealth-road/` | 財商養成：22 到 62 歲分配時間、看懂景氣、累積資產，讓被動收入追上支出。支援線上連線。 |
| 紅包心機 | `games/red-envelope/` | 吹牛派對：喜宴上輪流包紅包、越喊越高，下一家決定抓不抓。3–8 人。支援線上連線。 |
| 尾牙內鬼 | `games/office-mole/` | 社交推理：內鬼偷換尾牙獎品，靠監視器線索、人資調查和投票揪出來。5–12 人，不需主持人。支援線上連線。 |
| 急診室24小時 | `games/er-24/` | 全合作：檢傷分級、搶床位、處理重症撐到天亮。1–4 人，含單人模式與四種難度。支援線上連線。 |
| 貓咪咖啡廳 | `games/cat-cafe/` | 板塊拼放：拼出 4×4 咖啡廳，滿足 10 種貓咪的入住條件。2–4 人。支援線上連線。 |
| 網紅爆紅計畫 | `games/influencer/` | 輪抽收集：選內容卡經營頻道，追演算法、躲炎上。2–5 人。支援線上連線。 |
| 中元普渡 | `games/pudu/` | 推運氣：翻供品擺上供桌，好兄弟不爽就翻桌，燒紙錢、順手牽羊互相陷害。2–6 人。支援線上連線。 |
| 台北租屋大逃殺 | `games/taipei-rent/` | 交易談判：房東、二房東、房客換房、漲租、檢舉違建，秘密目標加限時談判。3–6 人。支援線上連線。 |
| 魔法學院期末考 | `games/magic-exam/` | 擲骰填表：四科考卷（魔藥、占星、飛行、變形），單人等第挑戰，可列印紙本。1–8 人。支援線上連線。 |
| 夾娃娃大師 | `games/claw-master/` | 手眼協調：按住移動爪子夾娃娃，碰倒扣分，落後有救援卡。2–6 人。支援線上連線。 |
| 時空當鋪 | `games/time-pawn/` | 競標收集：公開喊價、密封出價、一口價輪流，湊時代套組賣收藏家，小心贗品。3–5 人。支援線上連線。 |
| 股市大亨 | `games/stock-tycoon/` | 股市交易：每天埋一張內線卡操縱收盤價，搶單推高盤中價、放空、放話，祕密大亨目標加分。2–6 人。支援線上連線。 |
| 期貨戰士 | `games/futures-warrior/` | 看盤對戰：K 線逐根揭曉，同時決定做多做空、口數槓桿、停損停利，每盤後教你看懂真實技術型態。2–6 人。支援線上連線。 |

## 結構

- `index.html`：遊戲大廳
- `games/<id>/index.html`：每款遊戲各自是一個自足的 HTML 檔
- `assets/net.js`：所有遊戲共用的線上房間引擎（Firebase Realtime Database，房主權威、秘密資訊端對端加密、斷線 45 秒由 AI 代打、回來自動還座位）。每款遊戲只要定義一個 `GAME` 物件（strip / secret / action / waiting 等）就能接上；網址加 `?net=local` 可以在同一台電腦開多個分頁測試
- `assets/ui.css`：所有遊戲共用的手機版排版修正
- `manifest.webmanifest`、`icons/`：PWA 安裝資訊
- `covers/<id>.webp`：大廳封面圖（1536×640，12:5）。檔案存在就會蓋過程式畫的佔位圖，沒有就維持佔位圖，不用改程式。封面圖不放進 `PRECACHE`，第一次看過之後才會被快取
- `sw.js`：離線快取。新增遊戲時把 `./games/<id>/` 加進 `PRECACHE`（不要加 `index.html`，Cloudflare 會轉址，離線會打不開），並把 `VERSION` 加一
- `assets/fonts/`、`assets/vendor/`：字型和 Firebase SDK 都放在自己的網站上，不依賴 Google Fonts 或其他 CDN（有些醫院、公司網路會擋）。頁面不要再加外部資源
- `_headers`、`404.html`：Cloudflare Pages 的快取標頭與找不到頁面時的畫面
- `.github/workflows/pages.yml`：推到 `main` 就自動部署到 GitHub Pages

## Cloudflare Pages 設定

連接這個 repo，Production branch 選 `main`，Framework preset 選 None，Build command 和 Build output directory 都留空。

## 本機測試

```sh
python3 -m http.server 8000
```

然後開 http://localhost:8000/ 。
