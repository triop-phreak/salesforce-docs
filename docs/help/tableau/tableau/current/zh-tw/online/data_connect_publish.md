---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2871e038b38f2e56f406426096c49d4e2d0076370782b307030933bae3c7fec
title: 使用 Data Connect 發佈
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17275a0ced4ef8ebbd71fe9b5fe4d4fca0f7f786c11c5e51a9528d2a1f2adc3c
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用 Data Connect 發佈

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

Data Connect 是由站台管理員管理的產品。但它可以為 Tableau Cloud 站台上的所有使用者提供查詢服務。發佈內容的 Creator 在使用 Data Connect 連線到私人網路資料時需要注意一些事項。這些事項概述如下。Explorer 和 Viewer 可利用 Data Connect，但基本上不知道它是否正在使用中。

## 資料庫連線

Data Connect 可部署提供資料庫查詢服務的 Bridge 用戶端。Data Connect 中使用的 Bridge 用戶端是適用於容器的 Linux 版 Tableau Bridge 的個別部署。因此，Data Connect 支援適用於容器的 Linux 版 Tableau Bridge 支援的所有資料庫連接器和資料庫驗證模式。有關詳情，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

Data Connect 支援即時資料來源和擷取資料來源。

Data Connect 僅支援為 Linux 建置的資料庫驅動程式。驅動程式必須包含在站台管理員在 Data Connect 設定期間設定的基礎映像中。

## 使用 Data Connect 查詢私人資料

需要使用 Data Connect 連線到私人網路資料的 Creator 可遵循 Tableau Desktop 中連線到資料並將其發佈到 Tableau Cloud 的[相同流程](https://help.tableau.com/current/pro/desktop/zh-tw/basicconnectoverview.htm)。使用 Data Connect 將資料保持為最新狀態還需要兩個額外步驟：

- 設定 Data Connect 時，站台管理員會建立集區。集區會定義將使用 Data Connect 的資料庫網域。對此資料庫網域的查詢會被傳送到 Data Connect Bridge 用戶端。
- （僅限已發佈資料來源）將每個資料來源發佈到 Tableau Cloud 後，資料來源擁有者必須對每個資料來源執行一項額外動作才能使用 Data Connect。

發佈資料來源後，可以變換該資料來源的認證，並更新連線資訊的其他方面。請參閱[更新 Bridge 連線資訊](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm)。

- **使用內嵌資料來源**：Data Connect 支援查詢內嵌資料來源。使用已發佈資料來源來擴充集中式資料來源有許多優點。有關更多資訊，請參閱[使用內嵌資料來源](https://help.tableau.com/current/online/zh-tw/to_bridge_eds.htm)。
- **設定重新整理排程**：Data Connect 可讓您定期排程擷取資料的重新整理。請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。
- **管理電子郵件通知**：若站台管理員已啟用此功能，您將收到有關您擁有的所有資料來源重新整理失敗的電子郵件通知。資料來源的重新整理由 Data Connect 管理時，您收到的通知類型、收到通知的時間以及可以設定的通知將與 Tableau Cloud 通知不同。請參閱[管理 Bridge 的電子郵件通知](https://help.tableau.com/current/online/zh-tw/to_bridge_eds.htm)。

## 對個別查詢的錯誤進行疑難排解

個別作業由 Data Connect Bridge 用戶端處理。要確定根本原因，所需的疑難排解步驟將取決於使用者情境。

站台管理員可以存取有關 Data Connect 提供服務的所有重新整理作業的資料。有關存取此資料的更多資訊，請參閱[監視 Data Connect 查詢健康情況](https://help.tableau.com/current/online/zh-tw/data_connect_admin.htm#Monitori)。

管理員洞察作業效能資料來源對於識別問題是否普遍發生在同一個資料庫或同一個 Data Connect 代理程式上特別有用。

若節點變得狀態不良，Bridge 用戶端及其執行的查詢可能會失敗。若要對節點健康情況進行疑難排解，請參閱[對服務初始化和健康情況進行疑難排解](https://help.tableau.com/current/online/zh-tw/data_connect_admin.htm#Troubles)。

### 即時查詢錯誤

使用者開啟即時資料來源設定為使用 Data Connect 的儀表板時，會出現即時查詢錯誤。這些錯誤表示資料庫連線存在問題。有關常見的疑難排解步驟，請參閱[確定即時查詢問題的原因](https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm#livequery)。

### 擷取重新整理失敗

若擷取重新整理不成功，資料來源擁有者會收到電子郵件通知。這些電子郵件通知將包含錯誤訊息，這些訊息可支援對問題進行疑難排解。有關資料來源擁有者可以如何對其作業進行疑難排解的詳細資訊，請參閱[確定排程重新整理問題的原因](https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm#refresh)。