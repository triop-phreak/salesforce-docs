---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02accb29c87716ad9835ec2fa48c63ea5a6c7acfe55eb77bcdd25d9632ddf69f
title: 關於 Tableau Server 資料字典（工作群組資料庫）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8eba97c8de8bdb1e4c61d44102e65465f39e7e2aac76d626b266dd704b52fd3
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[跳至主要內容](#main-content)

# 關於 Tableau Server 資料字典

Tableau Server 資料字典包括了有關 Tableau Server 存放庫之「工作群組」PostgreSQL 資料庫中的表和檢視等資訊。此資料庫為 Tableau Server 提供永續性儲存，主要用於支援該應用程式。資料字典不會完整描述資料庫中的所有表和欄位，但可供想要查詢資料庫以瞭解有關 Tableau Server 使用情況資訊的客戶使用。由於資料庫及其內容旨在支援 Tableau Server，因此結構和內容可能會有所變更，但是不會顯示警告。這表示，透過直接查詢資料庫所建置的任何自訂檢視都可能會中斷。

> [!IMPORTANT]
> 
> **重要提示**：資料字典提供**「現況」**支援層級。如需根據字典建立報告的幫助，包括向資料庫寫入查詢或更新損壞的工作簿，請參與 Tableau 社群論壇。

[開啟資料字典](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "資料字典")。