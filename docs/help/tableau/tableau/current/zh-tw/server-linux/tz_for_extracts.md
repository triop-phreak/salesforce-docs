---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 593637265496d6db97f061bf48620642ae5194a68ad6a9c82b98d6f216fb7f6e
title: 設定擷取的網站時區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4300b01fd63f81876a781aaa14feafd8bf997246b736a67491fdd94c3f75e90b
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定擷取的網站時區

在網站中，以擷取為基礎的資料來源會以國際標準時間 (UTC) 作為預設時區。伺服器管理員可以設定不同的時區。

若要設定擷取的網站時區：

1. 以管理員身分登入到 Tableau。
2. 在您要設定的網站上，按一下 `Settings`。
3. 在 `Site Time Zone for Extracts` 區段中選取時區，然後按一下 `Save`。

在計算欄位中，NOW() 或 TODAY() 之類的函數會查看時區。有關擷取的詳情，請參閱 Tableau Desktop 說明中的[擷取您的資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。

時區設定除了用於以擷取為基礎的資料來源以外，也會對內部擷取產生影響。例如，Tableau 連線到以檔案為基礎的資料來源（如文字檔案）時，會在內部自動建立擷取。同樣，Tableau 使用內部擷取整合來自不同來源的資料時也會發生這種情況。

時區設定也會影響相對日期篩選器標題的呈現方式。

**附註：** 在瀏覽器中檢視工作簿時，相對日期篩選器說明（例如，「過去 7 天」）將使用您的當地時區顯示。但是，匯出的檔案（「下載」>「影像」或「下載」>「PDF」）會在 Tableau Cloud Pod 上渲染，該 Pod 使用 Pod 的時區。這可能會導致匯出的篩選條件說明與瀏覽器檢視最多相差一天。這僅影響說明文字，並且您的基礎資料保持準確。若要在瀏覽器和匯出的檢視中保持一致的說明，請使用**「日期範圍」**使用固定的開始和結束日期進行篩選。