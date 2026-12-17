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

循序學習頁在登入後會將章節進度與答題紀錄寫入 Supabase；未登入時保存在目前瀏覽器。模擬練習頁會保存逐題作答、錯題狀態與本次練習摘要，登入時寫入 answer_attempts、mistake_book、study_sessions，未登入時保存於 localStorage。雲端與本機資料尚未完成自動合併及跨裝置衝突處理。申論目前僅保存文字並提供自我檢核要點，沒有 AI 評分。

## 安全
未來串接 Supabase 時，僅使用 anon/publishable key 並設定正確 RLS；service_role key 不可放在前端。


Pages deployment workflow is enabled via GitHub Actions.


## Learning content expansion (initial stage)
- `data/curriculum.json`: four-subject map aligned to the Ministry of Examination syllabus.
- `data/question-bank.json`: staged original practice questions with source metadata, including multiple choice, fill-in recall and essay rubrics.
- `data/law-sources.json`: official legal source register with revision/effective-date notes and freshness warnings.
- `learn.html`: progressive study center.
- `mock.html`: mixed-subject practice mode with local/cloud answer history, mistake tracking, and study-session summaries (still limited to the initial practice bank; not a full official-format mock exam).
- `laws.html`: legal source/version center.
- `docs/CONTENT_GOVERNANCE.md`: content provenance and anti-fabrication rules.

Official basis: Ministry of Examination syllabus and past-exam platform; Ministry of Justice Laws & Regulations Database; National Fire Agency announcements. All current sample questions are explicitly marked as original practice, not official past questions.


## Supabase cloud account (initial connection)
- Project: `fire-safety-academy` (Tokyo region)
- Browser client uses the public publishable key only; never place a service-role key in this repository.
- `cloud-sync.js` provides the browser client and first-stage import of legacy completed-unit progress.
- `account.html` provides email/password sign-up, sign-in, sign-out, and manual progress sync.
- The first migration created profiles, user preferences, learning progress, answer attempts, bookmarks, flashcards, mistake book, study sessions, content versions, and law source snapshots with RLS policies.
- Initial legacy sync is intentionally limited to completed units and a summary snapshot. It does not fabricate historical answer attempts or mark old mistake text as verified question records.


## Current practice data status
- Every current sample question is self-authored and marked as `original_practice`; none is represented as an official past-exam item.
- Questions now carry explicit `section_key` metadata. A section without mapped questions remains empty rather than borrowing unrelated subject questions.
- The initial bank is intentionally small (8 items). It is a workflow test set, not sufficient for exam preparation or score prediction.
- On successful authenticated use, mock practice writes individual attempts to `answer_attempts`, incorrect/correct status to `mistake_book`, and a session summary to `study_sessions`. Anonymous use stores equivalent lightweight records locally.
- Browser-to-cloud migration/merge, account email-confirmation end-to-end testing, and real-user RLS write verification remain pending.


## Learning dashboard and mistake review
- `dashboard.html` summarizes answer attempts, objective-question accuracy, recorded study duration, unresolved mistakes, chapter progress, and recent sessions.
- `mistakes.html` lists unresolved/resolved mistakes and lets the learner change resolution status.
- Both pages read authenticated records from Supabase; signed-out use reads local browser records only. There is not yet an automatic merge between local and cloud histories.
- Dashboard accuracy excludes essay responses and any attempt whose correctness is null.


## 112–113 年官方試題盤點
- `docs/PAST_EXAM_INVENTORY.md` records the verified inventory of the eight uploaded 112/113 subject PDFs: 16 essay prompts and 320 multiple-choice questions in total.
- This is an inventory and verification checkpoint only. It does not claim that all 320 questions have been transcribed or that official answer keys have been verified.
- Official answer verification, full question transcription, figure preservation, and syllabus-section mapping remain in progress.

- `data/official-essay-index.json` now contains the 16 essay prompts transcribed from the first pages of all eight uploaded 112/113 papers. The 113 alarm/evacuation essay includes a figure dependency flag; answer keys and model answers are intentionally not fabricated and remain pending verification.
