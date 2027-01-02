---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b01db73bc81947f36aac1ab95db1420652267602ba8e473f5e25b621a3ca62a
title: 終端使用者移轉檢查清單
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b2212a32d252993d6220f7061540775eb9744f9f8c8ac00b3a6a30b6de2d924
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 終端使用者移轉檢查清單

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

歡迎來到 Tableau Cloud！

您來到這裡是因為 Tableau 管理員最近將您的 Tableau Server 環境移轉到了[Tableau Cloud](https://online.tableau.com/)，這是 Tableau 完全管理的分析平台。

作為移轉的一部分，以下任務需要您花費幾分鐘時間，以確保順利轉換到 Tableau Cloud。如果在 Tableau Server 上使用以下任何功能，則需要在 Tableau Cloud 上重新建立它們。查看此清單以了解需要重新建立哪些功能並按照提供的步驟進行動作！

在移轉這些項目時，請與 Tableau 管理員一起存取 Tableau Server 和 Tableau Cloud。

- **網址動作**：需要更新源自 Tableau Server 的網址動作，以便它們指向 Tableau Cloud 網址，或者您可以使用已更新的欄位變數。請參閱[「網址動作」](https://help.tableau.com/current/pro/desktop/zh-tw/actions_url.htm)。
- **訂閱**：需要在 Tableau Cloud 站台上重新訂閱檢視、工作簿與流程。請參閱[建立檢視或工作簿訂閱](https://help.tableau.com/current/online/zh-tw/subscribe_user.htm)。
- **自訂檢視**：自訂檢視是檢視的複本，其中會套用您的選取項目和篩選器。需要在 Tableau Cloud 站台上重新套用自訂檢視。請參閱[使用自訂檢視](https://help.tableau.com/current/pro/desktop/zh-tw/customview.htm)。
- **列層級安全性**：在移轉時可變更使用者和群組名稱。如果您在 Tableau 資料原則、資料來源或工作簿內的列層級安全解決方案中使用群組與使用者名，則需要在移轉後更新它們。
- **資料問答濾鏡**：需要在 Tableau Cloud 上重新設定資料問答濾鏡。請參閱[為特定受眾建立聚焦資料問答的濾鏡](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_lenses.htm)。
- **收藏夾**：必須重新建立收藏夾。您可以將任何類型的內容新增至我的最愛，內嵌資料來源除外。請參閱[標記收藏夾](https://help.tableau.com/current/pro/desktop/zh-tw/favorites.htm)。
- **集合**：使用者需要在 Tableau Cloud 中重新建立集合。
- **使用者帳戶設定**：更新電子郵件設定和使用者介面選項。請參閱[管理您的帳戶設定](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm)。
- **已儲存的資料來源認證**：必須更新之前包含在已儲存憑證中的所有資料來源與流程。請參閱[為資料連線管理儲存的認證](https://help.tableau.com/current/pro/desktop/zh-tw/manage_stored_credentials.htm)。
- **Webhooks**：必須在 Tableau Cloud 上重新建立 Webhooks。請參閱[Tableau Webhook](https://help.tableau.com/current/developer/webhooks/zh-tw/index.html)。
- **內嵌解決方案**：如果 Tableau Server 檢視內嵌到任何其他應用程式中，則需要更新這些解決方案以使用 Tableau Cloud 設定。這包括但不限於內容項目的網址、網頁如何與項目互動以及對視覺化的驗證。
- **儀表板延伸模組**：根據使用案例，儀表板延伸模組可能需要適應新的 Tableau Cloud 環境。請參閱[儀表板延伸模組](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_extensions.htm)。Tableau 管理員可能需要[在您的雲端站台上設定儀表板延伸模組](https://help.tableau.com/current/online/zh-tw/dashboard_extensions_server.htm)。
- **資料管理**：若您的組織具有資料管理功能（透過先前購買的資料管理或透過購買 Tableau Enterprise），則必須更新資料品質警告和欄位描述。請參閱[虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. **您在這裡**：使用者移轉檢查清單