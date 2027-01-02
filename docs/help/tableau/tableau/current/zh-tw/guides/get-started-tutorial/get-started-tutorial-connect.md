---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7279aa6abffe8884a59a6c79e5e6528f668cc0e4d8378a494c4237bf452af3b7
title: 步驟 1：連線到範例資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af72f66eb4b4558d3723ead1537c917b59183916ed11750fe9f04e972c4567a4
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[跳至主要內容](#main-content)

# 步驟 1：連線到資料

您的經理要求您調查公司的整體銷售額和盈利能力並確定需要改進的重要方面。您有很多資料，但不知道從何處開始。您決定首先下載 Tableau Desktop Free Edition。

有關相關資源和影片，請參閱[使用 Tableau Desktop 連線至資料](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)。

## 開啟 Tableau Desktop 並開始

開啟 Tableau Desktop 後首先看到的是[開始頁](https://help.tableau.com/current/pro/desktop/zh-tw/environment_startpage.htm)。在這裡，您可以選取 Tableau 存取資料所需的連接器。

![Tableau 開始頁](/tableau/current/zh-tw/guides/get-started-tutorial/zh-tw/Img/gs_Connect1.png)

開始頁面提供了多個選項可供選擇：

**1.** **Tableau 圖示**。按一下任何頁面左上角的 ![Tableau 標誌圖示](/tableau/current/zh-tw/guides/get-started-tutorial/zh-tw/Img/gs_Connect2.png)，即可在開始頁面和製作工作區之間切換。

**2.** 「**連線」窗格**。

- 連線到檔案中的資料，例如 Microsoft Excel、PDF、空間檔案等。
- 連線到基於伺服器的平台中的資料，例如 Google 雲端硬碟、Amazon Redshift、Oracle，或 Tableau Cloud 或 Tableau Server 中的已發佈資料來源。
- 連線到您之前連線過的資料來源。

Tableau 支援連線到存儲在各個地方的各種資料的功能。 \[連線\] 窗格列出了您可能想要連線到的最常見地方，或者按一下 \[更多\] 連結以查看更多選項。有關連線到資料來源的更多資訊，請參閱本教程的[學習資料庫](https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-next.htm)。

**3.** 快速入門**加速器**：可以連線到自己資料的預先建置範本。

**4.** 快速入門**範例工作簿**：Tableau Desktop 隨附的範例工作簿。

**5.** **開啟**：最近開啟的工作簿。

**6.** **探索**：其他資源。

在連線窗格的已儲存資料來源下，按一下**範例 - 超級市場**，以連線至範例資料集。超級市場包含有關產品、客戶和銷售額的資訊，您可以利用這些資訊來確定這家虛構零售公司需要改進的關鍵領域。

若需要下載超級市場資料集，可以在 [Tableau Public 範例資料](https://public.tableau.com/app/learn/sample-data)頁面上找到該資料集，然後使用 Microsoft Excel 連接器。

![範例 - 「已儲存資料來源」下列出的 Superstore ](/tableau/current/zh-tw/guides/get-started-tutorial/zh-tw/Img/gs_Connect_Superstore.png)

選取 **\[範例 - 超級市場\]** 後，螢幕將如下所示：

![空白工作表](/tableau/current/zh-tw/guides/get-started-tutorial/zh-tw/Img/gs_Connect4.png)

瞭解更多資訊： Tableau 將如何處理您的資料？

連線到資料之後，Tableau 將執行以下操作：

- 開啟新工作表。這是一塊白板，您可以在其中建立您的第一個檢視。
- 顯示您連線到的資料來源。如果使用多個資料來源，您可以看到它們都列在此處。
- 將資料來源中的欄新增到左邊的**資料**窗格中。列會新增為欄位。
- 將資料類型（如日期、數位、字串等）和角色（維度或度量）自動指派給您的資料。（以後我們將詳細討論這些術語。）

若要查看有關資料的更多詳細資訊，可以選取左下角的**資料來源**頁面。在此，您可以查看您的前 1000 列資料，一些分析師將會發狂：排序或隱藏欄位、將欄位拆分為多個列，以及重命名列標題，這些都不需要修改原始資料。Tableau 中出現的情況存留在 Tableau 中；資料是安全的。

若巡覽到**資料來源**頁面以查看詳細資訊，只需按一下**工作表 1** 的索引標籤即可返回到開始的位置。

有關資料來源頁面的更多資訊，請參閱[學習資料庫](https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-next.htm)。

深入瞭解：準備您自己的資料。

如果連線到自己的資料，則在 Tableau 中連線到該資料之前，您可能需要進行一些準備工作。這是因為 Tableau 會進行與資料相關的假設，以便能夠正確顯示資料以供您使用。

有關準備資料的更多資訊，請參閱[學習資料庫](https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-next.htm)。

請轉到[步驟 2：進行拖放以率先觀看](https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-drag.htm)繼續。