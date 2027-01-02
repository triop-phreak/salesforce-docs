---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9718e2b7a8bb3f6da0519dd7ae83d8720ce0a9b8153e0d7f74db2164f80d9c61
title: 度量值與度量名稱
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_understanddatawindow_meavalues.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_understanddatawindow_meavalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f89259bc1cba00e222374e6cca1b997138446f1b0fddd29dd03da8627731f82f
description: Understand Measure Values and Measure Names fields for building views with multiple measures.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 度量值與度量名稱

\[資料\] 窗格包含一些不是來自原始資料的欄位， \[度量值\] 和 \[度量名稱\] 就是其中兩個。Tableau 會自動建立這些欄位，因此您可以建置涉及多個度量的特定檢視類型。

- 「度量值」欄位包含從您的資料中收集到一個具有連續值的欄位中的所有度量。從 \[度量值\] 卡中拖出個別度量欄位，從檢視中將其刪除。
- 「度量名稱」欄位包含從您的資料中收集到一個具有離散值之欄位中的所有度量的名稱。

## 如何使用度量名稱和度量值

Tableau 會自動建立這些欄位，因此您可以建置涉及多個度量的特定檢視類型。

從大多數方面來看， \[度量值\] 和 \[度量名稱\] 與 Tableau 中的其他欄位類似：

- 您可以為 \[度量名稱\] 顯示篩選器。
- 您可以設定 \[度量值\] 的格式 — 系統隨後將繼承該格式設定作為所有度量的默認格式設定。
- 您可以將 \[度量值\] 和 \[度量名稱\] 放在架上。
- 您可以為 \[度量名稱\] 的值分配別名。
- 您可以變更 \[度量名稱\] 值的手動排序順序。

## \[度量值\] 卡

當 \[度量值\] 位於檢視中時，Tableau 將建立一個 \[度量值\] 卡（下圖紅色框線中的卡），其中列出了資料來源中具有其默認彙總的度量。

![Tableau 工作表上的「測量值」卡。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv1.png)

可透過將單獨的度量拖出 \[度量值\] 卡，將其從檢視中移除。

## 關於度量名稱

當您需要在檢視中顯示多個度量時，可以使用 \[度量值\] 和 \[度量名稱\] 欄位。向檢視中新增 \[度量名稱\] 時，所有度量名稱在檢視中都顯示為列標題或欄標題。標題包括各個度量名稱。當使用顯示多個度量的文字表時，此功能將會很有用。例如，假設您有一個文字表，其中包含按地區劃分的各部門類別的彙總利潤。

![按地區和類別顯示利潤的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasource_omeasure1.png)

現在，假設您要顯示每個類別和地區的利潤和銷售額。向文字表中新增 \[Sales\] （銷售額）（透過將其拖放到檢視中來實現）時，將對度量進行組合，並將 \[度量值\] 欄位新增到 \[文字\] 。 \[度量名稱\] 欄位將自動新增到 \[列\] 架。

![按地區和類別顯示利潤和銷售額的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasource_omeasure2.png)

請注意在預設情況下標題名稱是如何移除彙總標籤的。您可能需要包括彙總或稱其為 \[Total Profit\] 和 \[Total Sales\] 。若要變更度量名稱，請在 \[列\] 架上以右鍵按一下（在 Mac 上按住 Control 按一下） \[度量名稱\] 欄位並選取 \[編輯別名\] 。進行變更，然後按一下 \[確定\] 。

![按地區顯示傢俱、辦公用品和技術的總利潤和銷售數據的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasource_omeasure3.png)

## 使用度量名稱和度量值建立視覺效果

透過 \[度量值\] 和 \[度量名稱\] ，您可以使用預設彙總同時顯示資料來源中所有度量的值。以下檢視是使用\[範例 - 超級市場\]資料來源建立的。它使用預設彙總顯示 \[資料\] 窗格中所有度量的值。

**建立此檢視**

使用 Superstore 範例工作簿建立新的工作表。

將 \[度量值\] 拖動到列

按一下 \[顯示\] 中的文字表。

\[顯示\] 中的文字表。

![Tableau 工作表上的「測量值」卡。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv2.png)

當然，此檢視僅僅適合於對資料進行快速調查，因為您無法透過比較不是度量同一內容的數位來產生大量細節 - \[Profit\] （利潤）和 \[Sales\] （銷售額）均以USD為單位，但 \[Discount\] （折扣）和 \[Profit Ratio\] （利潤率）則為百分比。

## 何時將度量名稱和度量值自動新增到檢視中

Tableau 會自動將 \[度量名稱\] 和 \[度量值\] 欄位新增到檢視，以回應您執行的某些動作。

### 混合軸

可透過混合軸來在同一個連續軸中顯示多個度量。有關詳情，請參閱[將多個量值的軸融合為一個軸](https://help.tableau.com/current/public/desktop/zh-tw/multiple_measures.htm#Blended)。當您使用此方法時，Tableau 會自動將 \[度量名稱\] 和 \[度量值\] 新增到檢視，從而允許您向混合軸中新增其他度量。

### 在檢視中有多個度量時使用顯示

如果檢視中有多個度量，當您從 \[顯示\] 中選取某些視覺化類型時，Tableau 將自動新增 \[度量名稱\] 和 \[度量值\] （或只新增 \[度量名稱\] ）。

- 如果在檢視中有多個度量時選取並排顯示的條形，Tableau 會同時新增 \[度量值\] 和 \[度量名稱\] 。例如，您的原始檢視可能使用折線來顯示一段時間內的 \[Sales\] （銷售額）和 \[Profit\] （利潤）：
    
    ![「列」架上的兩個度量欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv3.png)
- 如果從 \[顯示\] 中選取並排顯示的線條，檢視將更新以包括 \[度量名稱\] 和 \[度量值\] ：

![「列」架上的「度量值」欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv4.png)

- 如果在檢視中有多個度量時從 \[顯示\] 中選取並排顯示的圓形，Tableau 將會新增 \[度量值\] 和 \[度量名稱\] ：
    
    ![「列」架上的「度量值」欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv5.png)
- 如果在檢視中有多個度量時從 \[顯示\] 中選取雙線條，則 Tableau 會新增 \[度量名稱\] ，但不會新增 \[度量值\] ：
    
    ![「列」架上的兩個度量欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/mnmv6.png)
    
    這類似於混合軸，只不過 Tableau 使用單獨的值範圍（檢視左側一個範圍，右側一個範圍）來使線條盡可能緊密對齊。而對於混合軸，Tableau 只使用一個值範圍，並且線條可能緊密對齊，也可能不會緊密對齊。

## 度量名稱和度量值如何使用每個度量的圖例

如果檢視中有 \[度量值\] 和 \[度量名稱\] ，您可以為每個單獨度量的資料進行顏色編碼。有關詳情，請參閱[度量值和色彩圖例](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#LegendsPerMeasure)。