---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7cdee652582450b3b30e7f376b72204ef925a3dc8830e4bf778554ef8d81df7
title: 使用內嵌資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06734a9cdab8ef70ccf4f1b99c75ed7a8cc031451d411fb73a1a24101dd85edb
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用內嵌資料來源

Tableau Bridge 支援內嵌資料來源 (EDS) 和已發佈資料來源。透過 EDS 支援，可以按原樣移轉需要 Bridge 的現有內容，而不是將內嵌資料來源轉換為已發佈資料來源。

**附註**：對於包含內嵌資料來源的 Bridge 資料擷取重新整理連線，可以合併來自多個來源的資料。請參閱[多個連線情境](https://help.tableau.com/current/online/zh-tw/to_bridge_manage.htm)。

## 注意事項

- 對於每個用戶端，Bridge 最多可以支援 16 個即時查詢。透過內嵌資料來源支援，重新整理的配額會有額外的計數。
- 有關 Tableau Bridge 會如何影響站台容量的資訊，請參閱 [Bridge 站台容量](https://help.tableau.com/current/online/zh-tw/to_bridge_site_capacity.htm)。
- 資料內嵌到工作簿中時，為工作簿獨有；其他 Tableau Desktop 使用者無法連線到該資料。可以設定擷取重新整理排程，就像為已發佈資料來源設定排程一樣。
- 每個內嵌資料來源具有單獨的資料連線。連線到資料的重複複本時，例如連線到相同的原始資料，並且每個工作簿都有自己的重新整理排程時，效能可能會受到影響。
- 設定資料來源的集區對應與私密網路允許清單後，現有排程作業將路由到 Bridge。這是因為嵌入式資料來源的網路類型是由集區對應與私密網路允許清單決定。
- 已發佈資料來源通常是長時間執行的資料擷取重新整理工作的最佳選項。有關詳情，請參閱[最佳化 Bridge 更新效能](https://help.tableau.com/current/online/zh-tw/to_bridge_eds_performance.htm)。
- 使用 Tableau Bridge 重新整理的內嵌擷取使用即時查詢。擷取在 Tableau Cloud 伺服器上寫入，而不是在 Tableau Bridge 用戶端電腦上寫入。因此，在規劃組織如何使用內嵌擷取時，請考慮即時查詢逾時。請參閱[逾時限制](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm#timeout)。

### 限制

- 不支援 Bridge 舊版排程。
- 預設集區不支援嵌入的資料來源。必須使用已設定的集區。有關詳情，請參閱[設定 Bridge 用戶端集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。
- 連線為內嵌資料來源時，Bridge 不支援檔案資料（例如 .cvs 和 .xlsx）的即時連線。
- Bridge Windows 用戶端支援嵌入式資料來源檔案的資料擷取重新整理。必須使用已設定的嵌入式資料來源集區，且檔案路徑必須使用 UNC 格式。Tableau 建議將檔案上限設定為 5 GB。
- 適用於容器的 Bridge for Linux 不支援檔案資料。
- 如果資料來源是內嵌的，則使用 Tableau REST API 發佈的工作簿或使用 API 的工具（如 Content Migration Tool）不支援透過 Tableau Bridge 重新整理資料。
    - 此限制也適用於使用 Tableau Cloud Web 介面中直接的「上傳」選項手動上傳的工作簿。
    - 如果是指向 UNC 路徑的 Excel 檔案或一般檔案，使用 REST API 發佈將導致 [`FAKEPATH` 錯誤](https://help.salesforce.com/s/articleView?id=005232592&type=1)。發生此錯誤是因為基於 API 的發佈流程無法正確解析 Bridge 用戶端的本機或網路檔案路徑。
    - 因應措施：要確保內嵌的 Excel 資料來源可以使用 Tableau Bridge 成功重新整理，必須直接從 Tableau Desktop 發佈工作簿。或者，我們建議將資料來源單獨發佈到 Tableau Cloud，然後將工作簿連線到該已發佈資料來源。

### 具有即時連線的內嵌資料來源

1. 為資料來源設定集區對應。有關詳情，請參閱[設定 Bridge 用戶端集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。
2. 從 Tableau Desktop 將資料來源連線設定為即時。
3. 從工作表中，按一下伺服器 >  發佈工作簿。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_wb.png)

5. 若要查看工作簿中內嵌的資料來源，請按一下資料來源。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_ds.png)

7. 按一下發佈。

發佈工作簿後，將使用工作簿中包含的資料來源來呈現工作簿。

### 具有擷取連線的內嵌資料來源

1. 為資料來源設定集區對應。有關詳情，請參閱[設定 Bridge 用戶端集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。
2. 從 Tableau Desktop 將資料來源連線設定為擷取。
3. 按一下工作表，然後在將擷取另存新檔表單中，提供擷取資料來源的名稱。
4. 從工作表中，按一下伺服器 >  發佈工作簿。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_EDS_extract2.png)

6. （可選）在「管理資料來源」功能表中，選擇允許重新整理存取。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_EDS_extract_access.png)

8. 按一下發佈。

發佈工作簿後，將使用工作簿中包含的資料來源來呈現工作簿。

### 編輯資料來源

或者，在發佈工作簿後，可以從「資料來源」索引標籤或工作簿中將連線類型從「即時」變更為「擷取」。也可以從工作簿中將連線類型從「擷取」變更為「即時」。

若要從「資料來源」索引標籤中將連線類型從「即時」變更為「擷取」：

1. 前往資料來源索引標籤。
2. 從「動作」功能表中，選取擷取。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_extract.png)

若要從工作簿中將連線類型從「即時」變更為「擷取」：

1. 前往檢視索引標籤。
2. 按一下編輯工作簿。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_edit_workbook.png)

4. 按一下左下角的資料來源索引標籤，然後按一下右上角的擷取。
5. 按一下建立擷取。

工作簿資料來源變更為擷取時，會自動建立作業。

若要將連線類型從「擷取」變更為「即時」，請從工作簿中變更連線。請勿從「資料來源」索引標籤中將資料來源從「擷取」變更為「即時」。

1. 前往檢視索引標籤。
2. 按一下編輯工作簿。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_edit_workbook.png)

4. 按一下左下角的資料來源索引標籤，然後按一下右上角的即時。
5. 按一下發佈，並重新整理工作簿頁面。

### 檢視重新整理作業

可以從「作業」頁面檢視多種工作類型。

對於使用 Bridge 的內嵌資料來源，工作類型為擷取重新整理/建立。對於使用 Bridge 用戶端的已發佈資料來源，工作類型為 Bridge 重新整理。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **附註**：將已發佈的工作簿連線類型從「即時」變更為「擷取」時，會建立排程作業。但是，工作類型並不表示 Bridge 用戶端用於排程作業重新整理或執行「立即重新整理」時的資料來源。工作類型會列為擷取重新整理/建立。

### 重新整理擷取

可以直接在 Tableau Cloud 上重新整理大多數雲端資料提供者所託管的資料擷取。

1. 登入發佈資料來源的 Tableau Cloud 站台。
2. 在「資料來源」頁面上，選取要重新整理的資料來源旁的「更多動作」圖示 (...)，然後從功能表中選取「重新整理擷取」。

![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_edsextract_refresh.png)

4. 選取「重新整理擷取」會對重新整理進行排程，但不會立即執行重新整理。若要執行重新整理，請前往擷取重新整理索引標籤，選取資料來源旁的更多動作圖示 (…)，然後按一下立即執行。

## 此區段的其他文章