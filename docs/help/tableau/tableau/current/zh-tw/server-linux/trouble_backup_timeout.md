---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9af614e378ae33165bb13c01be0774f13edef30e97a9238a00927d13bfc84397
title: Tableau 服務管理員 (TSM) 備份疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ad7879c2c3d9ab2f975ef8ce98950cb8846356c9275f1b2a17f2b89b8e82551
description: Troubleshoot TSM backup failures on Tableau Server.
---
[跳至主要內容](#main-content)

# Tableau 服務管理員 (TSM) 備份疑難排解

## 服務無法啟動，因此備份無法開始

當您備份 Tableau Server 時，開始步驟的其中一個步驟是確認主要服務正在執行，如果服務不在執行，請啟動服務。如果無法啟動這些服務：

- 使用中的存放庫
- 檔案存放區
- 叢集控制器

任何 Tableau Server 備份嘗試都將失敗，並出現以下其中一個錯誤：

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

若要成功備份 Tableau Server，請確定這些處理序可以啟動。