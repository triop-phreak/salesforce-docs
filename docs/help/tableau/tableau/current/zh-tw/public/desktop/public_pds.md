---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d157e6391fad36e6422f0018938cd50b281a0acfce96988dcce029a17034991
title: 在 Tableau Public 上使用已發佈資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab6885aefd6e9cfe4a6b747a72a3c19143fd11e96420256ceb5a923f8c563352
description: 若要在 Tableau Public 上建立視覺效果，第一步是連線到要視覺化的資料。可以選取連線到檔案、使用連接器連線到雲端中的資料，或連線到已發佈資料來源。有關在 Tableau Public 上連線到資料的詳情，請參閱 Creator：連線到 Web 上的資料。
products:
  - Tableau Public
---
[跳至主要內容](#main-content)

# 在 Tableau Public 上使用已發佈資料來源

若要在 Tableau Public 上建立視覺效果，第一步是連線到要視覺化的資料。可以選取連線到檔案、使用連接器連線到雲端中的資料，或連線到已發佈資料來源。有關在 Tableau Public 上連線到資料的詳情，請參閱 [Creator：連線到 Web 上的資料](https://help.tableau.com/current/public/desktop/zh-tw/creator_connect.htm)。

若連線到檔案或使用連接器，則資料擷取和連線資訊會內嵌到視覺效果中。要將同一檔案用作多個視覺效果的資料來源，必須為每個視覺效果單獨上傳檔案。已發佈資料來源會將資料與視覺效果分離，以便多個視覺效果可以連線到同一資料來源，並且該資料來源作為其自己的實體進行管理。這意味著，若已發佈資料來源得到更新，這些變更可用於所有連線的視覺效果。

## 使用已發佈資料來源建立工作簿

連線到已發佈資料來源可以輕鬆地在 Tableau Public 上進行實驗。使用已發佈資料來源，您無需擔心尋找合適的資料，並將其轉換為 Tableau 可以使用的格式。已發佈資料來源列於 Tableau Public 網站上，可供您連線。

**附註：** 無法從 Tableau Public Desktop Edition 連線到已發佈資料來源。

1. 在 Tableau Public 網站上，瀏覽到[已發佈資料來源](https://public.tableau.com/app/published-data-sources)。確保使用桌上型電腦存取此頁面。無法在行動裝置上建立視覺效果。
2. 閱讀資料來源的說明，找到看起來很有趣的資料來源。
3. 在資料來源的動作下，選取建立視覺效果。您會直接進入 Tableau Public Web 製作畫布，您可以在其中開始視覺化資料。

在使用 Tableau Public Web 製作從零開始建立視覺效果時，也可以連線至已發佈資料來源。在建立視覺效果時出現的「連線到資料」對話方塊中，選取 Tableau Public 以瀏覽已發佈資料來源。

## 建立已發佈的資料來源

要在多個視覺效果中重複使用相同的資料來源，請建立已發佈的資料來源。將資料來源發佈到 Tableau Public 後，其他使用者也可以基於該資料來源建立視覺效果。如果在設定檔上看不到建立已發佈資料來源的選項，則表示您沒有建立資料來源的權限。

1. 在 Tableau Public 設定檔上，選取「建立 > 資料來源」。
2. 在「連線到資料」對話方塊中，選取您資料來源使用的檔案與連接器。
3. 在「資料來源」索引標籤上，將資料拖曳到畫布上，然後設定任何關係或聯結。有關設定資料來源的資訊，請參閱[設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm)。
4. 完成資料設定後，選取「發佈為...」
5. 輸入角色的名稱，然後按一下「發佈」。
6. 為資料來源新增描述和標記。如果是描述，請輸入有關資料來源包含的內容、資料來自何處或其他詳細資料的資訊。該描述可幫助其他使用者決定是否使用該資料來源。如果是標記，請輸入單一標記以對資料來源進行分類。

您將進入設定檔上的資料來源索引標籤。在「動作」欄中，您可以編輯資料來源。

## 編輯或刪除發佈的資料來源

Tableau Public 設定檔中列出了已發佈的資料來源。發佈資料來源後，可以使用「動作」欄中的選項編輯中繼資料或資料來源本身。對已發佈資料來源所做的任何變更都將反映在連線到該資料來源的所有視覺效果中。如果刪除已發佈的資料來源，並且其他使用者已基於該資料來源建立了視覺效果，則這些視覺效果將中斷。

1. 在 Tableau Public 設定檔上，選取**「資料來源」**索引標籤。
2. 在「動作」欄中，選取更多動作（⋮) 功能表。
3. 選取要執行的動作。您可以編輯資料來源、重新命名資料來源、變更資料來源的標記、編輯資料來源的描述以及刪除資料來源。