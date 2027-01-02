---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9904be6d04004b9a8639e0678987624d4a5c96dfd58dfb90aa4b4ad6c826ebe0
title: 連線到資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b7fe8bea62c1cdd514ea3e638db43c0e7e9164e7de1bf9f4fd52705184357a1
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 連線到資料

在建置檢視並分析資料之前，必須首先將 Tableau Desktop 連線到資料。：Tableau Desktop 支援連線到儲存在各種位置的各種資料。例如，您的資料可以存儲在電腦上的試算表或文字檔中，或存儲在企業內伺服器上的巨量資料、關係或多維資料集（多維度）資料庫中。或者，您可以連線到 Web 上提供的公共域資料，如美國人口普查局資訊，或連線到雲端資料庫源，如 Google Analytics (分析)、Amazon Redshift 或 Salesforce。有關此流程的視覺化逐步解說，請觀看[使用 Tableau Desktop 連線到資料](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)訓練影片（3 分鐘）。

從 2019.3 開始，Tableau Server 和 Tableau Cloud 的 資料管理 供應項目中提供 Tableau Catalog。在環境中啟用 Tableau Catalog 後，除了連線到已發佈資料來源外，還可以在 Tableau Desktop 中的連線窗格上連線到 Tableau Server 中的資料庫和資料表。有關 Tableau Catalog 的詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 說明中的「關於 Tableau Catalog」。從 2021.4 開始，資料管理 包括虛擬連線，即資料的集中存取點。有關詳細資訊，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_vconn_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm) 說明中的「關於虛擬連線和資料原則」。

有關相關資源和影片，請參閱[使用 Tableau Desktop 連線至資料](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)。

## Tableau Desktop 和 Tableau Studio

在 Tableau Studio 中，可以直接從工具列選取連線來連線至資料。從連線功能表中，選擇下列連線選項：

已發佈資料來源：檢視或連線到您指定的 Tableau Server 或 Tableau Cloud 站台。

檔案：連線到本機試算表、文字或資料檔案。在連線到檔案對話方塊中，可以將檔案拖放到上傳區域中，或按一下瀏覽尋找您電腦上的檔案。

連接器：連線到伺服器、資料庫或雲端應用程式。在連接器對話方塊中，可以從精選連接器中選擇，包括 Microsoft SQL Server、MySQL、Oracle 和 Amazon Redshift，或使用搜尋列從企業雲端和資料庫來源的完整清單中尋找連接器。

已儲存資料來源：連線到已儲存的資料來源。在已儲存資料來源對話方塊中，使用搜尋列篩選您已儲存的連線，或從清單中選取卡。

啟動 Tableau Desktop 後，可供您使用的資料連接器會列於**連線**窗格上，此窗格是**開始**頁面上的左窗格。在「搜尋資料」下，選取 Tableau Server 以使用 Tableau Server 或 Tableau Cloud 來尋找資料。接著列出的是檔案類型，然後是常見伺服器類型或您最近連線的伺服器。按一下**「更多」**，以查看您可以使用的資料連接器的完整清單。

對於支援的檔案和資料庫，Tableau 會提供為這些資料類型打造和最佳化的原生連接器。如果「連線」下列出了您的檔案或資料庫類型，請使用此原生連接器連線到您的資料。若未列出您的檔案或資料庫類型，您可以選擇使用「其他資料庫 (JDBC)」、「其他資料庫 (ODBC)」、「Web 資料連接器」或以 Tableau 連接器 SDK 建置的「連接器外掛程式」來建立自己的連線。Tableau 對您使用這些選項建立的連線提供有限的支援。

Tableau Desktop 複本支援的資料連接器由您購買的版本決定。有關更多資訊，請參閱 Tableau 網站上的[資料連接器](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)清單。在連線到資料之後，您可以儲存連線，以在**「連線」**窗格上的**「儲存的資料來源」**部分中顯示資料來源。

您可以為想要進行的每個資料連線提供不同的資訊。例如，對於大多數資料連線，將需要提供伺服器名稱和登入資訊。對於某些資料連線，您可以[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm) 語句，啟用 SSL 的伺服器要求您在連線時選中「需要 SSL」核取方塊。以下部分討論了必須為要連線的每種資料類型提供的特定資訊。

**提示：**透過使用剪貼簿複製和貼上資料，可以在 Tableau 中快速建立資料來源。有關更多資訊，請參閱[使用剪貼簿資料建立資料來源或新增新連線](https://help.tableau.com/current/pro/desktop/zh-tw/clipboard_datasource.htm)。

## Tableau Server 和 Tableau Cloud Web 製作

登入 Tableau 站台，然後在首頁上選取「新建」 > 「建立工作簿」，以開啟「連線至資料」頁面。您在頁面上看到的索引標籤取決於您擁有的產品。

在 Tableau Server 上，從下列索引標籤中選取以連線至資料：

- **此網站上**。瀏覽至或搜尋發行資料來源。若有 資料管理，還可以使用虛擬連線連線到資料。若有已啟用 Tableau Catalog 的 資料管理，還可以連線到外部資產，例如資料庫、檔案和表。
- **檔案**。直接在瀏覽器中上傳 Excel 或文字型資料來源（.xlsx、.csv、.tsv）。
- **連接器**。連線到存放於企業雲端資料庫中或伺服器上的資料。

有關連線至資料的詳情，請參閱[Creator：連線到 Web 上的資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_connect.htm)。

在 Tableau Cloud 上，從下列索引標籤中選取以連線至資料：

- **此網站上**。瀏覽至或搜尋發行資料來源。若有 資料管理，還可以使用虛擬連線連線到資料。若有已啟用 Tableau Catalog 的 資料管理，還可以連線到外部資產，例如資料庫、檔案和表。
- **檔案**。直接在瀏覽器中上傳 Excel 或文字型資料來源（.xlsx、.csv、.tsv）。
- **連接器**。連線到存放於企業雲端資料庫中或伺服器上的資料。
- **Dashboard Starter**。用來製作和分析來自 Oracle Eloqua、Salesforce、ServiceNow ITSM 和 QuickBooks Online 的資料。

有關連線至資料的詳情，請參閱[Creator：連線到 Web 上的資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_connect.htm)。

Tableau 網站支援的資料連接器由網站的伺服器和您的授權層級確定。有關詳情，請參閱[我可以使用 Tableau 站台做什麼？](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_overview.htm)

連線到資料後，您可以儲存連線，以在網站的**「資料來源」**部分中顯示連線。

## 請求新連接器

如果 Tableau 沒有原生（內建）的資料連接器，請考慮在 Tableau 社群上請求一個連接器。使用社群中的[想法](https://community.tableau.com/community/ideas)來搜尋您的連接器，以查看是否已請求該連接器，如果已請求，請對其進行投票。如果沒有列出，請新增它。Tableau 會定期查看社群中的想法，以說明確定應該向產品新增哪些功能。

## 此區段的其他文章