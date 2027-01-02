---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0774e372aa88f3bf4148f1f736d39f7be0560f79f09c29f4ffac6a714701706d
title: 「資料詮釋」中的詮釋類型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/explain_data_explanation_types.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/explain_data_explanation_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc6eb314b36f94246eae6ae308437d25a5aebf55f68db3291faf34d91bcfab05
description: Understand the explanation types Explain Data generates for analyzed marks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 「資料詮釋」中的詮釋類型

每次在視覺化或儀表板中選擇新標記並執行「資料詮釋」時，Tableau 都會考慮該標記和工作簿中的基礎資料執行新的統計分析。會在「資料指南」窗格的可展開部分顯示可能的詮釋。有關「資料詮釋」如何分析和評估詮釋的資訊，請參閱[資料詮釋如何運作](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_explained.htm)。

## 探索基礎值

此部分列出了每個可以詮釋的度量（稱為_目標度量_）的詮釋。此處列出的每個詮釋都描述了與在分析標記上測試的目標量值的關係。運用您對資料在現實世界的實際理解來確定「資料詮釋」給出的關係是否有意義且值得探索。

![詳細說明已分析標記的資料詮釋，其中突出顯示的文本描述了高於預期行程距離總和 8,800 的值。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_targetmeasure.png)

在此範例中，「旅程距離」是目標量值

### 基礎特徵

這些詮釋描述了檢視中標記的基礎記錄如何對所詮釋量值的彙總值做出貢獻。標記屬性可以包括[極值](#MA-Extreme)、[Null 值](#MA-Null)、[記錄數](#MA-NR)或標記的[平均值](#MA-AVG)。

**附註**：有關詮釋中常用術語的定義，請見詮釋中的[詮釋中的術語和概念](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#TermsToKnow "連結到詮釋中使用的 Tableau 術語和概念的定義。")。

#### 極值

此詮釋類型指示一或多個記錄值是否明顯高於或低於大多數記錄。如果某個模型支持該詮釋，則表明極值正在影響被分析標記的目標量值。

當標記包含極值時，並不自動意味著其是異常或者您應將那些記錄排除在檢視之外。您需要根據分析作出自己的決定。詮釋只是指出標記中存在相關的極值。例如，它可以揭示記錄中誤輸入的值，比如香蕉花費 10 美元而不是 10 美分。或者，它可以揭示某個銷售員的季度銷售業績很好。

**附註**：此詮釋必須由作者啟用才能在已發佈工作簿的檢視模式下可見。有關詳情，請參閱[控制資料詮釋的存取](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_control_access.htm)。

<table style="border-left-style: none;border-left-width: 6px;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>這個詮釋表示：</b></p><ul><li>分析標記中的基礎記錄數。</li><li>對目標量值有貢獻的一或多個極值。</li><li>標記中值的分佈。</li><li>與每個分佈值對應的記錄詳細資訊。</li></ul><p><b>探索選項：</b></p><ul><li>將遊標暫留在圖表中的圓圈上以查看其對應的值。</li><li>選取詳細資訊清單下方的向左或向右箭頭可滾動查看記錄詳細資訊。</li><li>如果可用，選取<b>「檢視完整資料」</b>，然後選取<b>「完整資料」</b>索引標籤以查看表中的所有記錄。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p style="font-weight: bold;">隨後的分析步驟：</p><ul><li style="font-weight: normal;">如果記錄數較少，請檢查這些值與極值的比較。</li><li style="font-weight: normal;">如果極值明顯高於或低於其他記錄值，則排除它並考慮它如何改變分析標記的值。</li><li style="font-weight: normal;">考慮有極值和沒有極值的資料時，請藉此機會套用您對資料的實用知識。<br><br></li></ul></td><td>&nbsp;</td><td><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_ev_dist.gif" alt="在此範例中，租用 463 小時的單個極值導致總租用時間的總和高於預期的 613 小時。"></p><p>在此範例中，租用 463 小時的單個極值導致總租用時間的總和高於預期的 613 小時。</p><p>這個值很高的可能原因是有人在歸還自行車時忘記將自行車停在適當的位置。在這種情況下，作者可能希望排除此值以供將來分析。</p><p>&nbsp;</p></td></tr><tr><td><h5>可視化差異</h5><p><b>本區段顯示：</b></p><ul><li>排除極值後，分析標記值如何變化。</li></ul><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><b>探索選項：</b></p><ul><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li><li>探索有和沒有極值（或多個值）的差異。</li><li>作者可以將檢視作為新工作表開啟，並套用篩選器以排除極值。</li></ul><p style="font-weight: bold;">隨後的分析步驟：</p><ul><li>如果極值明顯高於或低於其他記錄值，請將其排除並查看它如何改變分析標記的值。</li><li>考慮有極值和沒有極值的資料時，請藉此機會套用您對資料的實用知識。</li></ul></td><td>&nbsp;</td><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_ev_vizthediff.png" alt="使用地圖快照視覺化差異標題，並附有說明文字，表示當排除極值時，該值從 619.3 變更為 155.5。"><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_ev_vizthediff.gif" alt="在此範例中，排除極值 483 時，與檢視中的其他標記相比，分析標記不再那麼高。"></p><p>在此範例中，排除極值 483 時，與檢視中的其他標記相比，分析標記不再那麼高。其他標記現在十分突出。作者可能想要探索其他標記，以考慮為什麼這些其他地點的自行車租賃時間更長。</p></td></tr></tbody></table>

#### Null 值

Null 值詮釋類型可顯示標記中缺失資料量高於預期的情況。其可表明目標度量值為 Null 的比例以及 Null 值可能如何影響該度量的彙總值。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>這個詮釋表示：</b></p><ul><li>分析標記（藍色圓圈）的目標度量中值為 Null 的百分比。</li></ul><p><b>探索選項：</b></p><ul><li>將游標暫留在散點圖中的每個圓圈上，以查看其詳細資訊。</li><li>捲動以查看更多圖表。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p style="font-weight: bold;">隨後的分析步驟：</p><ul><li>可選擇性地排除標記中的 Null 值，以進行進一步分析。</li></ul></td><td>&nbsp;</td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explain_data_nullvalues.png" alt="含「資料詮釋」文字的散佈圖，說明空值的百分比可能對平均值有貢獻。"></p><p>在此範例中，目標度量中的 Null 值百分比顯示為藍色圓圈。</p></td></tr></tbody></table>

#### 記錄數

這種詮釋類型描述了基礎記錄的計數何時與總和相關。分析發現標記中彙總的記錄數量與標記的實際值之間存在關係。

雖然這看起來很明顯，但這種詮釋類型可幫助探索標記值是否受到其記錄中值的大小的影響，或者僅僅是因為分析標記中的記錄數。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>這個詮釋表示：</b></p><ul><li>分析標記（深藍色條）的目標量值中的記錄數。</li><li>來源視覺化中其他標記的目標量值中的記錄數（淺藍色條）。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每條上可檢視詳細資料。</li><li>捲動以查看更多圖表。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p style="font-weight: bold;">隨後的分析步驟：</p><ul><li>比較記錄的單個值是低還是高，或者分析標記中的記錄數是低還是高。</li><li>作者們，如果您對大量記錄感到驚訝，可能需要對資料進行標準化。</li></ul></td><td>&nbsp;</td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_nr.png" alt="顯示行距離計數與總和之間關係的散佈圖，其中「資料詮釋」文字解釋了出行距離總和可能較高，因為 8 月的記錄數量較多。"></p><p>在此範例中，針對「本月騎乘」的每個值列出了「旅程距離」的記錄數，這是原始視覺化中的一個維度。八月的總行程距離值最高。</p><p>您可能會探索八月的行程距離值最高，是因為八月出現更多行程，還是因為某些行程時間更長，而具有最高的行程距離。</p></td></tr></tbody></table>

#### 標記的平均值

這種詮釋類型描述了量值的平均值何時與總和相關。比較平均值是低還是高，或者記錄數是低還是高。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>這個詮釋表示：</b></p><ul><li>來源視覺化中使用維度的每個值的目標量值平均值。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每條上可檢視詳細資料。</li><li>捲動以查看更多圖表。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p><b>隨後的分析步驟：</b></p><ul><li>比較平均值是低還是高，或者記錄數是低還是高。例如，利潤高是因為賣出很多東西，還是因為賣出昂貴的東西？</li><li>嘗試找出分析標記的平均值顯著更高或更低的原因。</li></ul><p>&nbsp;</p></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_ar_ctr.png" alt="選取平均行程距離維度，並說明平均行程距離正在增加所解釋標記的預期行程距離總和。"><p>在此範例中，八月的平均行程距離與大多數月份相比，並沒有顯著地高或低。這表示八月的旅程距離更高，因為八月的騎行次數更多，而不是人們乘坐的時間更長。</p></td></tr></tbody></table>

### 具有影響的單一值

使用此詮釋可了解構成分析標記的記錄值組成。

這種詮釋類型確定未視覺化維度中的單值何時可能對分析標記的彙總值有貢獻。未視覺化維度是資料來源中存在，但目前並未用於檢視中的維度。

此詮釋表示何時某個維度的每個基礎記錄具有相同的值，或者何時某個維度值因許多或少數記錄，對分析標記具有相同的單值而突出。

**附註：**有關詮釋中常用術語的定義，請見詮釋中的[詮釋中的術語和概念](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#TermsToKnow "連結到詮釋中使用的 Tableau 術語和概念的定義。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>這個詮釋表示：</b><ul><li>分析標記（藍色條）與來源視覺化中的所有標記（灰色條）維度的單值記錄數百分比。</li><li>分析標記（藍色條）與來源視覺化中的所有標記（灰色條）維度的所有其他值記錄數百分比。</li><li>分析標記（藍色條）中某個維度的單值的目標量值與所有標記（灰色條）的平均值。</li><li>分析標記（藍色條）與來源視覺化中的所有標記（灰色條）維度的所有其他值目標量值平均值。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每條上可檢視詳細資料。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p><b>隨後的分析步驟：</b></p><ul><li>使用此詮釋可了解構成分析標記的記錄值組成。</li><li>作者可能想要建立一個新的視覺化來探索本詮釋中出現的任何未視覺化維度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_rsv_ctr.png" alt="使用條形圖解釋所選標記的數據詳細信息，顯示影響該值的記錄。"><p>在此範例中，統計分析表示，許多遊樂設施來自 Back Bay 車站周邊地區。請注意，車站周邊地區是一個未視覺化的維度，它與來源視覺化基礎資料中的旅程距離有某種關係。</p></td></tr></tbody></table>

### 貢獻較多者

使用此詮釋查看佔已分析標記最大部分的值。

對於 COUNT 彙總，貢獻較多者可顯示具有最多記錄的維度值。對於 SUM，此詮釋可顯示具有最大部分總和的維度值。

### 具有影響的維度

使用此詮釋可了解構成分析標記的記錄值組成。

這種詮釋類型表示，未視覺化維度的分佈可能對分析標記的總值有貢獻。這種類型的詮釋是用於目標量值的總和、計數與平均值。未視覺化維度是資料來源中存在，但目前並未用於檢視中的維度。

**附註**：有關詮釋中常用術語的定義，請見詮釋中的[詮釋中的術語和概念](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#TermsToKnow "連結到詮釋中使用的 Tableau 術語和概念的定義。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>這個詮釋表示：</b><ul><li>來源視覺化中已分析標記（藍色條）維度的所有值記錄數與所有標記（灰色條）維度的所有值百分比。</li><li>分析標記（藍色條）維度的所有值目標量值平均值，所有標記（灰色條）維度的所有值。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每條上可檢視詳細資料。</li><li>捲動以查看更多圖表。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p><b>隨後的分析步驟：</b></p><ul><li>使用此詮釋可了解構成分析標記的記錄值組成。</li><li>作者可能想要建立一個新的視覺效果來探索本詮釋中出現的任何未視覺化維度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_rd_ctr.png" alt="詳細說明所選標記及其分佈資料的資料詮釋。"><p>在此範例中，統計分析顯示，與整體標記的搭乘次數相比，從南部車站和 MIT 搭乘的次數較多，從 Charles Circle 和 Kendall 搭乘的次數較少。</p><p>請注意，車站名稱是一個未視覺化的維度，它與來源視覺化基礎資料中的旅程距離有某種關係。</p></td></tr></tbody></table>

### 具有影響的度量

這種詮釋類型表示，未視覺化量值的平均值可能對分析標記的總值有貢獻。未視覺化量值是資料來源中存在，但目前並未用於檢視中的量值。

此詮釋可以顯示未視覺化量值與目標量值之間的線性或二次關係。

**附註**：有關詮釋中常用術語的定義，請見詮釋中的[詮釋中的術語和概念](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#TermsToKnow "連結到詮釋中使用的 Tableau 術語和概念的定義。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>這個詮釋表示：</b><ul><li>目標量值的總和與檢視中分析標記（藍色圓圈）和所有標記（灰色圓圈）未視覺化量值的平均值之間的關係。</li><li>如果目標量值的總和，因為未視覺化量值的平均值高或低而有高有低。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每個圓圈上可檢視詳細資料。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p><b>隨後的分析步驟：</b></p><ul><li>作者可能想要建立一個新的視覺化來探索本詮釋中出現的任何未視覺化量值。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_rm_ctr.png" alt="詳細說明所選度量的資料詮釋。"><p>在此範例中，旅程距離高的一個可能原因是平均租用總時間也高。</p></td></tr></tbody></table>

## 要探索的其他內容︰

此部分顯示了分析標記獨特或不尋常的可能原因。這些詮釋：

- 不要詮釋為什麼這個標記的值就是這樣。
- 與來源視覺化中的量值沒有任何關係。
- 不考慮任何目標量值。

### 其他感興趣的維度

使用此詮釋可了解構成分析標記的記錄值組成。

與檢視中所有其他標記值分佈相比，分析標記中未視覺化維度分佈是不尋常的。未視覺化維度是資料來源中存在，但目前並未用於檢視中的維度。

**附註**：有關詮釋中常用術語的定義，請見詮釋中的[詮釋中的術語和概念](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#TermsToKnow "連結到詮釋中使用的 Tableau 術語和概念的定義。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>這個詮釋表示：</b><ul><li>來源視覺化中已分析標記（藍色條）維度的所有值記錄數與所有標記（灰色條）維度的所有值百分比。</li></ul><p><b>探索選項：</b></p><ul><li>將滑鼠暫留在每條上可檢視詳細資料。</li><li>捲動以查看更多圖表。</li><li>選取\<span class="uicontrol">「開啟」</span> <img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_openviewicon.png" alt="開啟「檢視」圖示。"> 圖示以查看視覺效果的更大版本。</li></ul><p><b>隨後的分析步驟：</b></p><ul><li>使用此詮釋可了解構成分析標記的記錄值組成。</li><li>作者可能想要建立一個新的視覺效果來探索本詮釋中出現的任何未視覺化維度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/explaindata_exp_rd_tvd.png" alt="詳細說明其他感興趣維度的資料詮釋。"><p>在此範例中，很大比例的記錄與陰天天氣相關。因為資料是關於波士頓的自行車租賃，並且分析標記是八月的旅程距離，我們可以假設天氣和平常一樣溫暖潮濕。人們可能會在陰天更頻繁地租用自行車以避免炎熱。八月也可能有更多的陰天。</p></td></tr></tbody></table>