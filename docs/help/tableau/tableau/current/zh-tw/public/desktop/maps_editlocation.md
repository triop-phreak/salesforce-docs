---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e884586bfab6296210fc93f6c053f0da6362b9cc82e05d2c40e4251d2bfe1248
title: 編輯未知或不明確的位置
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e515a25fe1bf1369a4e295c354910a2205896647e4d55c28658f38ea1277ab3b
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 編輯未知或不明確的位置

有時，Tableau 會無法識別資料中的一個或多個位置名稱。發生這種情況時，這些值會在地圖檢視右下角標記為**未知**。如果 Tableau 無法辨識一個位置或縮寫，或者位置不明確且可能存在於多個位置，可能會發生這種情況。

發生這種情況時，您可以在檢視中新增其他資訊以定義位置，或編輯未知位置名稱以對應至已知位置。

## 新增更多欄位至檢視

如果資料集合包含不明確的位置（例如，「亞伯丁」，可能會出現在多個州/省或國家/地區中），則在檢視中新增其他地理欄位，例如，\[州/省\] 或 \[國家/地區\]，以定義資料的正確位置。如果資料窗格中有階層，Tableau 將自動使用適當的階層層級來解析位置不明確性。

## 在 \[特殊值\] 功能表中編輯位置

有時因為拼寫錯誤或其他問題，可能會提示未知位置。發生這種情況時，您可以使用 \[特殊值\] 功能表來修正資料中未知或不明確的位置。若要執行此動作： 

1. 在檢視右下角，按一下列出地圖中未知位置數量的特殊值指標。這將開啟 \[特殊值\] 功能表。
2. 在 \[特殊值\] 對話方塊中，選取 \[編輯位置\] 。
    
    ![美國地圖，藍色圓圈表示資料點，顯示三個不明位置的訊息。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/editlocation1.png)

**附註：** 如果看不到特殊值指示符，您也可以選取 \[地圖\] \> \[編輯位置\]

\[編輯位置\] 對話方塊可以讓您釐清 Tableau 中無法辨識和不明確的位置值。

### 編輯不明確的位置

未識別的位置和不明確的位置可能列在 \[編輯位置\] 對話方塊中。

如果資料只跨越一個州/省或國家/地區，您可以從資料的具體欄位指定每個城市的國家/地區 和/或 州/省以修正一些不明確的位置，或告知 Tableau 參考哪些欄位來獲取該資訊。此選項在 \[編輯位置\] 對話方塊的 \[地理角色\] 區段中。舉例來說，如果有多個不明確的城市，您可以指定 \[州/省\] 來修復它們。

![「編輯位置」視窗，其中已展開「州/省」下拉式清單，顯示從「無」到「寄件者」欄位（州或省）的變更。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/editlocation4.png)

如果 \[編輯位置\] 功能表的 \[國家/地區\] 或 \[州/省\] 索引標籤中不明確或未知的位置，先修正這些問題可能會解析更小地理角色中的某些不明確位置，例如城市。

### 編輯未知位置

在 \[編輯位置\] 對話方塊中，按一下其中一個未識別的儲存格以將已知位置相符到您的未知資料。按一下未識別的儲存格時，將出現一個搜尋框。當您開始在搜尋框中鍵入時，Tableau 將組建可能位置的清單。從清單中選取一個位置。

![「編輯位置」視窗包含用於設定地理角色的選項以及「將值與位置匹配」部分中展開的包含城市選項的下拉清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/editlocation2_482x412.png)

或者，您可以輸入緯度和經度來手動將值對應到地圖上的點位置。若要執行此動作，請在無法辨識的儲存格中開始輸入，然後從下拉式功能表中選取 \[輸入緯度和經度\]。

![為無法辨識的地理資料的「輸入緯度和經度」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_editlocation.png)

**附註：** 輸入緯度和經度時，以十進位格式輸入值。例如，阿迪斯阿貝巴是緯度：9.033140，經度：38.750080。

### 限制清單中的位置

預設情況下，下拉式功能表中會列出所有可能的位置。若要限制清單以只顯示尚未與您的資料相符的位置，請在 \[編輯位置\] 對話方塊的左下角選取 \[僅在下拉清單中顯示未相符的位置\] 選項。

## 另請參閱：

[指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm)

[Tableau 支援用於構建地圖檢視的位置資料](https://help.tableau.com/current/public/desktop/zh-tw/maps_data.htm)