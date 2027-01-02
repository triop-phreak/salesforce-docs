---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 881d8e6636dbd5841e7f56bdd01c66b4140f4e75ed0afd1925f7a1c763127ef3
title: 執行身分使用者疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/zh-tw/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 162c64567ddc37356e0d85d9dda2b813241e92a075d8612e5e4ca34bf3b8d629
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[跳至主要內容](#main-content)

# 執行身分使用者疑難排解

如[執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas.htm)主題中所述，Tableau Server 需要對它所安裝到的電腦具有類似管理的存取權限。因此，當您更新執行身分服務帳戶時，背景處理程序將為該帳戶設定對 Tableau 電腦的使用權限。然而，在一些複雜的部署方案中，可能需要在本機 Tableau Server 電腦上驗證或手動設定執行身分服務帳戶權限。使用本部分來驗證在部署內執行 Tableau Server 的電腦上設定使用權限的方式。此部分還包括描述如何設定使用權限以及如何為執行身分服務帳戶設定安全性原則的過程。

## 此區段的其他文章