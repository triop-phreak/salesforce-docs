---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 675eff79a2d891cd7326e377bd2c7d6d9008a406670691cf4a632d9ecb93567e
title: 移轉虛擬連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1cfc5e2c3e4e9277d8260357a1671b3c85ac2e6364914a8a0e0324de730ac4a
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 移轉虛擬連線

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

若您的組織依賴 Tableau Server 中的虛擬連線，必須先移轉這些連線，然後才能繼續。若您沒有為 Tableau Server 設定虛擬連線，請跳過此程序。

將虛擬連線從 Tableau Server 移轉到 Tableau Cloud 為手動流程。必須在 Tableau Cloud 站台上重新建立虛擬連線（或已發佈資料來源和虛擬連線），以新的虛擬連線取代每個工作簿中的資料來源，然後將原始工作簿資料來源中的任何計算公式複製/貼上到已更新的資料來源。

**步驟 1：在 Tableau Cloud 上重新建立並測試虛擬連線**

請參閱[建立虛擬連線](https://help.tableau.com/current/online/zh-tw/dm_vconn_create_conn.htm)。

**步驟 2：重新建立使用虛擬連線建置的已發佈資料來源**

需要重新建立使用虛擬連線的所有已發佈資料來源：

1. 請遵循[使用虛擬連線](https://help.tableau.com/current/online/zh-tw/dm_vconn_use.htm)中的程序。
2. 在 Tableau Cloud 中[建立已發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)，使其完全鏡像原始伺服器資料來源。以下詳細資料必須相符：
    - 原始資料來源中的所有欄位必須存在於新資料來源中
    - 欄位名稱：大小寫也必須相符
    - 度量和維度必須從原始欄位對應到新欄位
    - 預設欄位設定。請參閱[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)。
3. 記下資料來源是否需要 Tableau Bridge。

**步驟 3：更新工作簿以取代先前的資料來源**

對於要移轉到 Tableau Cloud 的每個工作簿，從 Tableau Desktop 執行下列程序：

1. 登入 Tableau Server，巡覽至要移轉的工作簿，然後下載該工作簿。
2. 在工作簿中選取**檔案 > 關閉**。請勿關閉 Tableau Desktop。
3. 登出 Tableau Server： **伺服器 > 登入 http://example > 登出**。連線到 Tableau Server 時，您將收到有關登出的警告。按一下**「確定」**。
4. 登入 Tableau Cloud：**伺服器 > 登入 > Tableau Cloud**。
5. 從 Desktop 主畫面中，選取工作簿檔案，以再次將其開啟。
    
    您將收到兩則錯誤訊息：_無法完成動作_。關閉錯誤訊息。工作表開啟時，它將顯示訊息：_工作表不可用_。不要從主要視窗編輯連線。
6. 若您已建立新的已發佈資料來源，請跳至步驟 8。否則，請巡覽至**資料 > 新資料來源**，以更新資料來源。
    
    - 巡覽至為此工作簿建立的新虛擬連線，然後按一下**連線**。
    - 開啟原始 Tableau Server 工作簿並複製公式。將公式貼上到更新的 Cloud 工作簿中。
7. 建立與先前資料來源完全相符的新資料來源。欄位名稱必須完全相符。
8. 取代資料來源：在「資料」索引標籤上，右鍵按一下剛剛建立的資料來源，然後按一下 **取代資料來源**。在 **取代資料來源** 在中，在**取代**選取器中指定正確的來源，然後按一下**確定**。
9. 右鍵按一下舊資料來源，並選取**關閉**。
10. 要發佈資料來源：
    - 在 Tableau Cloud 中，選取**發佈 > 資料來源 > 資料來源名稱**。
    - 內嵌工作簿中，選取**發佈 > 工作簿**。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. **您在此處**：移轉虛擬連線
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm#clou)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)