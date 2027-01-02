---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5de1bb575c58e6d83f793dbf3f78c3b083d800e2205e51ab41c3a2c7e558a66e
title: 將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part3.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce5e815101b6b5aad4494e880c3519b236f8512d62fcb746e9876bd386f35a97
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

如果是執行手動移轉的組織，讓使用者（或使用者子集）將其熟悉的內容移轉到新的 Tableau Cloud 站台可能是有意義的。本主題中描述的內容移轉步驟可以由您組織中的使用者（有 Creator 角色）完成。

## 開始之前

在您著手進行內容移轉前，我們要再次強烈建議進行全面清點，並清理現有的 Tableau Server 環境。請參閱[打掃房子：您的內容讓您滿意嗎？](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm#Cleaning)

**讓 Tableau Server 燈保持亮起！**在移轉流程中，確保所有內容和業務流程在 Tableau Server 系統中保持正常作業。在確認內容和流程已正確移轉到 Tableau Cloud 之前，請勿解除 Tableau Server 環境。

## 第 1 步：使用最低存取原則為您的站台建立專案

我們建議使用最低存取原則設定新的 Tableau Cloud 站台。關鍵是要了解，在 Tableau Cloud 新增使用者後，他們可以開始存取平台上的內容。

開始前，建議您查看[快速入門：權限](https://help.tableau.com/current/online/zh-tw/qs_permissions.htm)以了解權限如何在 Tableau 中交互和繼承的進修課程。如果您熟悉 Tableau Server 環境中的這些概念，那麼您就可以開始了。Tableau Cloud 權限使用與伺服器相同的邏輯。

按照以下步驟設定具有最低存取嚴則的專案。

1. 建立更多專案前，在 Default 專案中設定[範本權限](https://help.tableau.com/current/online/zh-tw/permissions_capabilities.htm)
2. 移除「所有使用者」群組的權限。移除「所有使用者」可確保為專案為需要存取內容的使用者設定明確的權限。
3. [建立群組](https://help.tableau.com/current/online/zh-tw/to_add_users_groups.htm)隨著您的組織和/或內容的擴展，群組會簡化權限管理。

更多資訊請參閱[使用專案管理內容存取](https://help.tableau.com/current/online/zh-tw/projects.htm)。

## 第 2 步：新增具有 Creator 角色的使用者

設定最低存取原則後，現在是要新增要移轉內容的任何使用者。如果不依賴使用者移轉內容，則可以稍後在流程中新增他們。請參閱[為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)。

請遵循以下準則來新增 creator 使用者：

- 檢閱站台角色：[設定使用者站台角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。
- 您可以[手動新增使用者](https://help.tableau.com/current/online/zh-tw/sites_addusers.htm)，也可以[使用 CSV 文件匯入他們](https://help.tableau.com/current/online/zh-tw/users_import.htm)。
- 新增使用者並設定其角色後，將他們新增到您在上一步中設定的相應群組中。

## 第 3 步：移轉已發佈資料來源

如果多個工作簿使用單一發佈的資料來源，則只需移轉發佈的資料來源一次。

1. 在 Tableau Desktop 上，登入您的 Tableau Server 環境，巡覽到要移轉的工作簿，然後按一下「下載」。
2. 在 Tableau Desktop 中的資料功能表上，選取資料來源，選取建立本機複本，然後儲存資料來源的本機複本。
3. 從工作表開始，選取「資料 > 取代資料來源」。輸入以下選項：
    
    - 「當前」：當前「本機副本取代」：您儲存的本機副本
    - 在「資料」窗格中，以右鍵按一下原始資料來源，然後選取「關閉」。
4. 選取「伺服器」，然後按一下「登出」。
5. 在「資料」選單中選取資料來源，然後選取「發佈到伺服器」 。
6. 在 Tableau Desktop 中，登入 Tableau Cloud，然後發佈資料來源。
7. 必要時，在 Tableau Cloud 中排程重新整理該資料來源。更多資訊請參見[為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)。

如果新發佈的資料來源是工作簿中唯一的資料來源，則按照接下來的兩個步驟發佈工作簿。如果工作簿有多個已發佈的資料來源，請跳至下一步。

1. 發佈資料來源後，確認已選取「更新工作簿以使用已發佈的資料來源」。
2. 選取「伺服器」>「發佈工作簿」將工作簿發佈到 Tableau Cloud。

## 第 4 步：移轉具有多個已發佈資料來源的工作簿

對要移轉到 Tableau Cloud 的所有已發佈資料來源重複以下過程。

1. 在 Tableau Desktop 登入您的 Tableau Server 環境，巡覽到要移轉的已發佈資料來源，然後按一下「下載」 。
2. 在 Tableau Desktop 中開啟該檔案。在 Tableau Desktop 中的資料功能表上，選取資料來源，選取建立本機複本，然後儲存資料來源的本機複本。
3. 在「資料」窗格中，以右鍵按一下原始資料來源，然後選取「關閉」。
4. 對工作簿中的所有已發佈資料來源重複步驟 2-3。
5. 選取「伺服器」，然後按一下「登出」。
6. 從工作表開始，選取「資料 > 取代資料來源」。輸入以下選項：
    
    - 「當前」：當前的本機副本
    - 「取代」：您儲存的本機副本
7. 取代所有「已發佈資料來源」後，選取「選取」>「發佈工作簿」以將工作簿發佈到 Tableau Cloud。

如果工作簿還具有需要 Tableau Bridge 內嵌的資料來源，則這些資料來源將需要在移轉過程中單獨發佈。請參閱[發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)。

## 第 5 步：僅用於具有內嵌資料來源的工作簿

1. 在 Tableau Desktop 上，登入您的 Tableau Server 環境，巡覽到要移轉的工作簿，然後按一下**「下載」**。
2. 選取**「伺服器」**，然後按一下**「登出」**。
3. 選取**「伺服器」**，然後按一下**「登入」**以登入 Tableau Cloud。
4. 如果嵌入式資料來源需要 Tableau Bridge 進行自動重新整理並且是**檔案資料** （例如 .cvs 和 .xlsx），請按照以下說明作業 [發佈本地資料（僅限 Tableau Cloud）](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm#publish-onpremises-data-tableau-cloud-only)。
5. 如果資料來源不需要 Tableau Bridge **或者** 不是檔案子， 則**選取「伺服器」>「發佈工作簿」**。

## 第 6 步：移轉 Tableau Prep 流程

對於所有公開可用雲端資料，可能需要啟用 Tableau Cloud 進行查詢。要啟用連線性，請參閱[授權存取已發佈到Tableau Cloud的雲端資料](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/zh-tw/publish_tableau_online_ip_authorization.htm)。

針對要移轉至 Tableau Cloud 的所有 Tableau Prep 流程重複以下程序。在正在執行 [Tableau Prep 產生器](https://www.tableau.com/zh-tw/products/prep/download)的電腦上執行此程序。

1. 登入您的 Tableau Server 環境，巡覽到要移轉的流程，然後按一下「下載」。
2. 將在 Tableau Prep Builder 中開啟該流程：
    1. 如果該流程連線到至少一個已發佈資料來源，則將自動提示您登入伺服器。如果沒有自動提示，請從頂部功能表中選取「伺服器」\>「登入」，並登入 Tableau Server。
    2. 從頂部功能表巡覽並選取「伺服器」。在「登入伺服器 URL」中按一下「登出」。
    3. 如果該流程連線到至少一個已發佈資料來源，則會看到以下警告：  
        ![](/tableau/current/zh-tw/guides/migration/zh-tw/Img/prep-migrate_583x269.png)
    4. 按一下「登出」。
3. 巡覽至頂部功能表並選取「伺服器」\>「登入」\>「快速連線至 Tableau Cloud」，登入 Tableau Cloud。
4. 如果該流程不包括任何已發佈資料來源，請跳至下一步。如果該流程連線到至少一個已發佈資料來源
    1. 開啟「連線」窗格並連線至 Tableau Cloud 中已發佈資料來源的新版本。
    2. 拖放新連線以取代現有 Tableau Server 已發佈資料來源輸入步驟。
    3. 在連線飛出視窗的現有連線上按滑鼠右鍵，然後刪除 Tableau Server 已發佈的資料來源。
    4. 針對該流程中所有其他已連線的已發佈資料來源重複這些步驟。
5. 如果您的流程輸出到任何已發佈資料來源，請巡覽至輸出步驟並更新它們以引用 Tableau Cloud 上新發佈的資料來源。
    - 對流程中的所有其他輸出已發佈資料來源重複步驟。
6. 取代所有已發佈資料來源後，選取「伺服器」\>「發佈流程」或按一下右上角的「發佈」按鈕，在 Tableau Cloud 中發佈該流程。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. **您在這裡**：將資料來源、工作簿和流程移轉至 Tableau Cloud
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)