# 消防設備士學院 | Fire Safety Academy

消防設備士備考用手機優先 PWA 學習工具。

## 目前功能
- 四大考科入口與單元架構
- 單元完成進度與本機紀錄
- 示範選擇題、答題回饋與錯題整理
- JSON 備份匯入／匯出
- PWA manifest、Service Worker 離線快取
- GitHub Pages Actions 部署流程

## 部署
Workflow 位於 `.github/workflows/pages.yml`，推送到 main 後會嘗試部署。若 GitHub 尚未啟用 Pages，請至 Settings → Pages，將 Build and deployment 的 Source 設為 GitHub Actions。

預期網址：https://royalsdada-pixel.github.io/fire-safety-academy/

## 重要限制
這是可操作 MVP，不是完整官方教材或完整歷屆題庫。題目目前只有少量示範題，課程單元是備考架構；正式內容須依當年度考選部命題大綱及現行法規逐章校訂。示範題不可視為官方考題。

學習紀錄目前儲存在使用者目前瀏覽器 localStorage，不會自動跨裝置同步。請定期匯出 JSON 備份。Supabase 帳號登入、雲端同步及 AI 申論批改尚未接入。

## 安全
未來串接 Supabase 時，僅使用 anon/publishable key 並設定正確 RLS；service_role key 不可放在前端。


Pages deployment workflow is enabled via GitHub Actions.


## Learning content expansion (initial stage)
- `data/curriculum.json`: four-subject map aligned to the Ministry of Examination syllabus.
- `data/question-bank.json`: staged original practice questions with source metadata, including multiple choice, fill-in recall and essay rubrics.
- `data/law-sources.json`: official legal source register with revision/effective-date notes and freshness warnings.
- `learn.html`: progressive study center.
- `mock.html`: mixed-subject practice mode (currently limited to the initial practice bank; not a full official-format mock exam).
- `laws.html`: legal source/version center.
- `docs/CONTENT_GOVERNANCE.md`: content provenance and anti-fabrication rules.

Official basis: Ministry of Examination syllabus and past-exam platform; Ministry of Justice Laws & Regulations Database; National Fire Agency announcements. All current sample questions are explicitly marked as original practice, not official past questions.
