---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5549f39b59ad34797fcb913faa6828b04d05ca4d9499cd666e3bb62279bd3cd5
title: 為 Tableau Cloud 重新建立重新整理排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1c6c9c1f0c9b60f9a6bb83ebc8e5e2626443a91084030e4c3a31e4852533c4b
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 為 Tableau Cloud 重新建立重新整理排程

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

## 為擷取資料來源建立新的重新整理排程

- 對於擷取資料來源，巡覽到 Tableau Cloud 中的已發佈或內嵌資料來源。選取擷取重新整理 > 新建擷取重新整理 > 選取擷取排程。
    
    對於需要 Tableau Bridge 的資料來源，請確保在建立擷取重新整理之前已為連線設定 Bridge。請參閱[將 Bridge 用於私人雲端資料](https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm)。

## 為 Tableau Prep 流程建立新的重新整理排程

排程流程僅適用於資料管理客戶。

- 若要為 Tableau Prep 流程建立新的重新整理排程，請巡覽至 Tableau Cloud 中的流程。選取「排程工作」\>「新增工作」\> 選取並設定排程。對任何已連結工作執行相同動作。有關詳情，請參閱[排程流程工作](https://help.tableau.com/current/online/zh-tw/prep_conductor_schedule_flow_task.htm)。

Tableau Cloud 不支援流程的自訂排程。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. **你來了**：為 Tableau Cloud 重新建立重新整理排程
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)