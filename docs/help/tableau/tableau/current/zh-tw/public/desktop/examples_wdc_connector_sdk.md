---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f0927272b94924b74be52297eb42732cc9e1fa96002bcbb65710f10d071706d
title: 使用 Web Data Connector 3.0 SDK 建立的連接器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d0d02a3f77af349f9d0fa8b00512dbc694354b5d826da75f51424ed269b4cfb
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 使用 Web Data Connector 3.0 SDK 建立的連接器

Web 資料連接器 3.0 是 Web 資料連接器的最新版本，是 Tableau 的解決方案，用於連線到透過 API（而不是 ODBC/JDBC 驅動程式）公開的 Web 應用程式與服務中的資料。

Web 資料連接器 3.0 SDK 提供建立您自己的 Web 資料自訂連接器所需的工具。此外，可以從 Tableau Exchange 使用合作夥伴建立的連接器。

**附註：**Web 資料連接器 3.0 是 2022.3 Tableau 版本的一部分。

## 關於 Web 資料連接器 3.0

與以前的 Web 資料連接器版本不同，而與 Tableau 連接器 SDK 類似，Web 資料連接器 3.0 允許您為 Web 資料建立自訂連接器並將連接器封裝為 .taco 檔。WDC 3.0 連接器可以像使用 Tableau 連接器 SDK 建立的任何基於驅動程式的連接器一樣使用，並且不需要在自己的 Web 伺服器上託管連接器。

與其他 .taco 連接器一樣，WDC 3.0 連接器是封裝和簽署的 .jar 檔，其中包含一組 XML 和 Javascript/TypeScript 檔案。這些檔案定義了連接器的外觀和行為，包含：

- 基於 Web 的連接器 UI
- 用於從應用程式或服務端點檢索資料的 API 呼叫
- 將檢索到的資料對應到 Tableau 資料擷取的說明

### WDC 3.0 連接器限制

- 在 Tableau 的連線中使用 WDC 3.0 資料來源時，_不_支援向其他資料來源新增多個連線。
- Web 資料連接器 3.0 仍然僅限擷取，但除此之外，允許您像任何其他資料來源一樣視覺化資料並發佈分析。

## 組構您自己的連線器

要開始建立自己的自訂連接器，請參閱官方[Web Data Connector 3.0 文件](https://help.tableau.com/current/api/webdataconnector/zh-tw/index.html)。

## 使用 Web Data Connector 3.0 SDK 建立的連接器

使用 Web Data Connector 3.0SDK 建立連接器之後，請按以下步驟與 Tableau 搭配使用：

1. 下載連接器檔案，\[連接器名稱\].taco。
2. 將 .taco 檔案放在以下目錄中（預設位置）：
    - 對於 2021.2 及更高版本： <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>對於 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>對於 Tableau Prep Builder</th><th>適用於 Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows 使用者]\Documents\我的 Tableau 存放庫\Connectors</li><li>macOS - /Users/[使用者]/Documents/我的 Tableau 存放庫/Connectors</li></ul></td><td><ul><li>Windows：C:\使用者\[Windows 使用者]\文件\我的 Tableau Prep 存放庫\連接器</li><li>MacOS： /Users//Documents/我的 Tableau Prep 存放庫/Connectors</li></ul></td><td><ul><li><p>Windows：C:\Program Files\Tableau\Connectors</p></li><li><p>Linux：/opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - 對於 2021.1 及更早版本：<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>對於 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>對於 Tableau Prep Builder</th><th>對於 Tableau Server、Tableau Prep Conductor、Tableau Prep 流程製作</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows 使用者]\Documents\我的 Tableau 存放庫\Connectors</li><li>macOS - /Users/[使用者]/Documents/我的 Tableau 存放庫/Connectors</li></ul></td><td><ul><li>Windows：C:\使用者\[Windows 使用者]\文件\我的 Tableau Prep 存放庫\連接器</li><li>MacOS： /Users//Documents/我的 Tableau Prep 存放庫/Connectors</li></ul></td><td><ul><li>Tableau Server：[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>要為 Prep 啟用連接器，還需在以下位置新增您的 taco：</p><ul><li>Tableau Prep Conductor：[Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep Flow Authoring：[Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**注意：**安裝連線器後，它將顯示在 Tableau 中的連線器清單中。

如果您發現 WDC 庫、模擬器或任何開發人員範例有問題，請[在 Github 上提交問題](https://github.com/tableau/wdc3/issues)。

## 將 Tableau 連線到資料

1. 啟動 Tableau，並在「連線」下選取剛剛安裝的連接器的名稱。有關資料連線的完整清單，請在 「至伺服器」下面選取「更多」。
2. 輸入系統提示的資訊，然後選取「登入」。
3. 當連線器將您的資料擷取到 Tableau 時，請稍候。
4. 選取工作表索引標籤以開始分析。

## 連接器的載入順序

若連接器與已註冊的連接器具有相同的類別，則新連接器將被拒絕。兩個連接器共用相同的類別名稱時，首先載入的連接器具有優先權。

Tableau 會按目錄按下列順序載入連接器：

1. 內置 Tableau 連接器
2. 位於 `C:\Program Files\Tableau\Connectors`(Windows) 或`/opt/tableau/connectors`(Linux) 的連接器
3. 位於 `My Tableau Repository/Connectors` 的連接器
4. （選用）使用 `-DConnectPluginsPath` 在 dev 路徑中指定的連接器

## 已知問題（僅限 Tableau Server）

連線到 Tableau Server 上基於 WDC 3.0 的連接器時，使用者可能會看到「Tableau Server（版本 <版本號>）在使用此工作表時遇到錯誤」錯誤訊息。

出現此錯誤的原因是，用於建立工作簿的基於 Web 資料連接器 3.0 的連接器與多節點 Tableau Server 不相容。此問題已在維護版本中解決。有關詳細資訊，請參閱[使用基於 WDC 3.0 的連接器進行 Web 製作時，收到 HTTP 503 以及錯誤「遇到錯誤」](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503)知識文章。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/public/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) - 尋找資訊與工具來組建與測試您自己的自訂連線器。
- [使用 Tableau Exchange 中合作夥伴組建的連接器](https://help.tableau.com/current/public/desktop/zh-tw/gallery_connectors.htm) - 尋找並安裝 Tableau Exchange 中的連線器。