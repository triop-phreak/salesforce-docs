---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0932675afc3eb209c0274fa1d5c498730e7794db7358114bcc46288943679e73
title: 備份與還原
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 258b9ce93e2ee2d01f45c8584850419e7fa409d7cd83f178e17c6e633d604be8
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[跳至主要內容](#main-content)

# 備份與還原

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

注意：此主題僅適用於 Tableau Server。

Tableau Server 管理員應執行 Tableau Server 及其資料的每日備份。採取這些步驟有助於確認 Tableau Server 以最小的損失程度執行。您將使用 Tableau 服務管理員 (TSM) 命令列工具來備份和還原 Tableau 資料，包括 Tableau Server 本身的 PostgreSQL 資料庫，該資料庫會儲存工作簿和使用者中繼資料、資料擷取檔案，伺服器配置資料和記錄檔 ([Windows](https://help.tableau.com/current/server/zh-tw/db.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/db.htm))。從 2018.2 開始，Windows 版和 Linux 版 Tableau Server 均使用 TSM。