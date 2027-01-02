---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e95e5ec2b2960f00894eb9398d7f050c4323acc588ae977aa662cc374589d85a
title: 伺服器當機報告程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/crashdata_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/crashdata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb763bc4681fb6034abf740a87708fcb7abadf7d3abde4c5b602905748053ef4
description: Understand the Server Crash Reporter that sends crash logs to Tableau for diagnosis.
---
[跳至主要內容](#main-content)

# 伺服器當機報告程式

Tableau Server 管理員可以啟用一個選項，以在服務器具有導致當機的問題時允許將記錄和相關檔傳送到 Tableau。Tableau 使用這些檔案來確定和解決導致當機的問題。此選項預設情況下處於停用狀態，並且只應該在無須遵守資料隱私相關法規的組織中啟用。

**重要資訊：**如果您的資料須遵守隱私法規，請不要啟用損毀報告。

如果 Tableau Server 具有導致當機的問題，則會組建記錄檔和傾印檔案。如果啟用了當機資料上載功能，那麼這些檔將被自動收集並壓縮成預定時間在背景傳送的加密包。此加密包以小塊形式傳送以限制對網路效能產生的影響。一次只會打包和上載一個當機報告（在上載之前的包之前不會打包新的當機報告），並按「先進先出」順序傳送。您可以安排在非使用高峰期視窗中執行傳送，以進一步減少對您的使用者造成的任何影響。

加密包由當機傾印檔案和記錄組成，包括以下檔案：

- 當機/核心傾印檔案
- 與當機相關的錯誤記錄檔
- 與當機相關的資訊清單檔

這些檔可能包含包括以下內容的資料：

- 特定於電腦的資訊（例如：硬體、作業系統、域）。
- 發生當機時記憶體內容的快照，包括應用程式活動詳細資料（比如與資料連線有關的資訊）、使用者在 Tableau 中執行的動作，以及在 Tableau 中處理的資料。
- Tableau 資訊，包括客戶可識別的資訊。

## 此區段的其他文章