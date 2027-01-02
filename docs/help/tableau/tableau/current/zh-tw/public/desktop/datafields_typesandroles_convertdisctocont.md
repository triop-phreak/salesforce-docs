---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6a44a8735bdc7272b3c58e3177fec29cfb5adfe842c12a4606bb0409982c54d
title: 在離散和連續之間轉換欄位
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cd325b0fb87be8f2368676a63e14c0679eb8abf3d4f720abfa195e5fb5dc6f8
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在離散和連續之間轉換欄位

您可以將量值從離散轉換為連續，或從連續轉換為離散。並且，您可以將日期維度和其他數值維度轉換為離散或連續。有關連續和離散欄位的詳情，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)。

還可以[將量值轉換為維度](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_convertdimtomeas.htm)。

## 轉換量值

您可以將量值從離散轉換為連續，或從連續轉換為離散。按一下欄位並選取「離散」或「連續」。欄位為連續時將顯示為綠色，為離散時將顯示為藍色。

對於「資料」窗格中的量值，以右鍵按一下欄位並選取「轉換為離散」或「轉換為連續」。欄位的色彩將相應發生變化。

## 轉換日期欄位

您可以在離散和連續之間轉換日期欄位。離散日期會作為標籤，連續日期將具有與度量相似的軸。

按一下檢視中的任何日期欄位，並選取其中一個內容功能表選項，將該欄位從離散轉換為連續，或從連續轉換為離散。

若要轉換「資料」窗格中的日期欄位（並因此確定在將該欄位拖到檢視中時的預設結果），請以右鍵按一下該欄位並選取「轉換為離散」或「轉換為連續」。

## 使用「置放欄位」對話方塊

作為某些使用案例中的捷徑，可以右鍵按一下 + 拖曳（在 Mac 上為選項 + 拖曳）將欄位從資料窗格到檢視。這將開啟「放置欄位」對話方塊，其中包含各種形式的欄位。可用的選項取決於所拖曳欄位的資料類型。此對話方塊的主要目的是選擇彙總，但可能提供從維度變更為度量或在連續和離散之間進行選擇的選項。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dropfield_string.png "字串維度的「放置欄位」對話方塊")

選取要使用的選項，然後按一下「確定」以完成拖曳動作。