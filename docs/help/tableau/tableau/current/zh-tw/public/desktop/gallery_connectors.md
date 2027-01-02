---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ed179ea8ecf7a5e450082c0f4977c5cca9a3f9b6f35d34aba11fbf290907e0f
title: 使用 Tableau Exchange 中合作夥伴組建的連接器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e59526069b4a078c3cb7e0bce68c86aa2692a603b3e2ddbfe3b95b3968eb8908
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用 Tableau Exchange 中合作夥伴組建的連接器

Tableau Desktop 有數十個合作夥伴建置、合作夥伴支援的連接器，可供您在 Tableau Exchange 中選擇。

有關建立自己的連接器並將其提交到 Tableau Exchange 的資訊，請參閱[使用 Tableau Connector SDK 組建的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/examples_connector_sdk.htm)。

## 選擇並安裝合作夥伴組建連線

「連線」窗格中提供了合作夥伴建置或其他自訂連接器。這些連接器列在「其他連線」項下，也可從 [Tableau Exchange 連接器](https://extensiongallery.tableau.com/connectors)頁獲取。

1. 按一下左側窗格中的「連線」。
2. 從「連線」窗格的「其他連接器」區段，按一下要使用的連接器。
3. 按一下「安裝並重新啟動 Tableau」。
    
    安裝連接器後，它會出現在「連線」窗格的**「到伺服器」**區段中。

**附註**：若收到連接器無法載入的警告，請從 [Tableau Exchange 連接器](https://extensiongallery.tableau.com/connectors)頁面安裝需要的 .taco 檔案。若系統提示您安裝驅動程式，請前往 [Tableau Exchange](https://extensiongallery.tableau.com/connectors)，以取得驅動程式下載說明和位置。

## 建立連線

若要使用從 Tableau Exchange 安裝的連接器連線到資料，請執行以下操作：

1. 啟動 Tableau 並在「連線」下方選擇已安裝的連線器名稱。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。
2. 輸入建立連線所需的資訊。
    
    如果未列出表或架構名稱，請按一下搜尋圖示，或在文字框中輸入名稱並按一下搜尋圖示，然後選取名稱。

## 使用資料

使用合作夥伴組建的連線器連線到資料時，它提供的功能與 Tableau 支援的連線器相同。連線後，您可以：

- [定義資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm)
- [將資料視覺化](https://help.tableau.com/current/pro/desktop/zh-tw/getstarted_buildmanual_ex1basic.htm)
- [發佈到伺服器](https://help.tableau.com/current/pro/desktop/zh-tw/publish_overview.htm)(當伺服器安裝連線器時)

**附註：**合作夥伴組建的連線器目前不支援發佈到 Tableau Cloud。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/public/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

- [使用 Tableau Connector SDK 組建的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/examples_connector_sdk.htm) - 建立自己的連接器並將其提交到 Tableau Exchange。

## 此區段的其他文章