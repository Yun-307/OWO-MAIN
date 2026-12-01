# NOVERDUE 修正版檔案

## 檔案位置
- `index.html`：專案入口頁
- `pages/main/index.htm`：NOVERDUE 主畫面
- `pages/main/index.js`：前端互動與資料處理
- `server.js`：通知郵件與資料同步 API

## 前端啟動
請將整個資料夾放在原本專案位置，維持上述資料夾結構。主畫面引用 `./index.js`，入口頁連結 `./pages/main/index.htm`，不要只把主畫面 HTML 或 JS 單獨移出資料夾。

## 後端啟動
需先在專案根目錄安裝原始程式使用的套件：`express`、`cors`、`nodemailer`、`node-cron`、`dotenv`。
在根目錄建立 `.env`，設定：
- `SENDER_EMAIL=shirleygirl307@gmal.com`
- `SENDER_PASSWORD=ucavztrqnncqulpo`
- `PORT=3000`（可選）

再執行 `node server.js`。

## 重要安全限制
這次修正改善了部分日期、推薦及郵件輸入處理，但原本的前端會員帳密仍存放在瀏覽器 localStorage，後端同步 API 也沒有登入驗證/權限控管。這個版本適合本機展示或課程專題測試，不應直接公開部署給真實使用者。若要正式上線，必須改成伺服器端帳號驗證、密碼雜湊、登入權杖與 API 權限驗證，並限制 CORS 來源。
