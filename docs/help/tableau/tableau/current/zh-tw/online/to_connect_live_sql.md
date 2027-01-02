---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d4a46151ca154fc0a9384527adb17d01afd980408333603e4ed1b6303ea631f
title: Tableau Cloud：允許與雲端中基於 SQL 的資料進行即時連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44c4da054705bdd83996f44a14dbec12742498826602649f5707ceb031deddc6
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 允許與雲端平台中託管的資料進行即時連線

可使用多種選項管理 Tableau Cloud 工作簿的基礎資料。可根據業務需求選擇如何保持資料更新。可根據資料來源利用即時連線，也可以建立資料擷取並定義資料擷取排程以保持資料更新。還可以內嵌認證，要求使用者在開啟連線到內容的檢視時，提供用於存取資料的認證。

如果在雲端平台上維護關聯資料，您可以在將工作簿和資料來源發佈到 Tableau Cloud 時使用與該資料的即時連線。使用即時連線時，不需要發佈資料的靜態擷取。

## 啟用加密連線

使用 SSL 加密連線是適用於基礎資料來源選項。在 Tableau Desktop 中建立連線時，您可以為託管 SQL 資料的連線啟用 SSL 加密。完成以下步驟以啟用加密連線。

> [!TIP]
> 
> **提示**：確保 Tableau Cloud 位於資料提供者的授權清單（安全清單）上。

1. 在 Tableau Desktop 中，連線到資料。
2. 在 \[伺服器連線\] 對話方塊中，選中 \[需要 SSL\] 核取方塊。
3. 如果是 PostgreSQL、SQL Server 相容連線、以及其他沒有在資料來源中內嵌憑證選項的連線，請按一下「確定」以完成動作。
    
    如果是某些相容連線，會在 「需要 SSL」 核取方塊下方出現連結的文字。這表明您可以指定要使用的備用憑證檔案，例如自簽章憑證。
4. （可選）使用自簽章憑證或其他自訂憑證透過 SSL 連線到此資料。
    
    1. 選取顯示的連結文字。
        
        ![](/tableau/current/zh-tw/online/zh-tw/Img/to_connect_live_sql1.png)
    2. 在 \[設定和使用 SSL 憑證\] 對話方塊中，指定憑證的 **.pem** 檔案。
        
        例如，對於 Amazon RDS 上託管的資料的 MySQL 連線，您可以指向 Amazon 上位於[此地址](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem)的自簽章憑證檔案。

### 不受信任的憑證

如果使用的是 Tableau Cloud 不信任的憑證，例如自簽章憑證或公司內部 CA 簽署的憑證，則從 Tableau Cloud 連線時可能會出現問題。執行以下解決方案之一。

- 如果連接器允許內嵌自訂憑證，請使用它。（這是上一節使用的方法）
- 為資料庫獲取由受信任的公用 CA 簽署的新憑證。
- 使用 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)，它是 Tableau 的連線 proxy。可以使用 TDC 檔案、屬性檔案或在 Windows 系統信任存放區中安裝憑證，將憑證設定為在執行 Bridge 的電腦上受信任。

### 支援的連接器

有關支援的連接器清單，請參閱 [Creator：在 Web 上連線到資料](https://help.tableau.com/current/online/zh-tw/creator_connect.htm#connector_list)主題中的「Tableau Cloud」索引標籤。

如需連接器所支援功能的詳情，請參閱 Tableau 使用者說明中[支援的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)一節中的特定連接器主題。

**附註**：Tableau Prep Conductor 不支援此清單中的所有連接器。若要查看支援的連接器清單，請開啟 Tableau Prep Builder，然後展開 \[連線\] 窗格。

## 另請參閱

- Tableau 說明中的[連接器範例](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#exampleconnections_overview.htm)