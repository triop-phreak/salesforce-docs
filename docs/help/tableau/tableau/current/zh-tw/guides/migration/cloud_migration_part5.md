---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2184533e7c07363c3ba84b58beff8d2ff3a45ddcc4d34d0e5a885ada90413883
title: 為移轉的使用者設定權限和內容存取權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75d542a3d6f7060483947e8ca4874d0b2fe01d5d7ba0205fc2ef28351ec35410
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 為移轉的使用者設定權限和內容存取權

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

現在，您已在 Tableau Cloud 新增資料來源、工作簿與 Prep 流程，可以新增使用者。在此之前，請務必瞭解 Tableau 如何決定哪些使用者有權存取哪些資料。Tableau Cloud 可讓您指定哪些使用者有權存取內容，並可讓您限制資料來源內的資料存取權。

我們將使用內容存取工具限制哪些使用者有權存取內容項目，並使用資料列層級安全性工具限制使用者可以在資料來源中查看的資料。

## 內容存取權

專案、巢狀專案和單個內容項目均受權限規則約束。可以查看這些規則如何在 Tableau Server 環境中使用，然後在 Tableau Cloud 中重新建立它們。請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

## 資料列層級安全性

若有任何具有資料列層級安全性的資料來源或工作簿，資料列層級安全性權限和計算將需要針對 Tableau Cloud 進行更新，因為使用者名稱和群組名稱可能會在轉換期間發生變更。請參閱[在資料列層級限制存取權](https://help.tableau.com/current/pro/desktop/zh-tw/publish_userfilters.htm)和[為資料列層級安全性建立資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_create_rlspolicy.htm)。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. **您在此處**：為移轉的使用者設定權限與內容存取
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)