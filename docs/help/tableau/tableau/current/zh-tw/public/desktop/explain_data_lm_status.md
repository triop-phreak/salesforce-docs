---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83df9c69cb4063521706bc1e852ebc5eb9c4d935d68d43576f4d9eb51aa5acfd
title: 「資料詮釋」中的已分析欄位
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcc35cd03c5696a2ced3f40e413d157bfdf3a10f61fb4265261ba20973f88ae0
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 「資料詮釋」中的已分析欄位

資料詮釋在儀表板或工作表上執行統計分析，以查找極端值標記，或者專門針對您選取的標記執行分析。分析還會考慮目前檢視中未表示的資料來源中可能相關的資料點。

「資料詮釋」可能不包含分析中資料來源的每一欄。在許多情況下，某些類型的欄位將自動從分析中排除。有關詳情，請參閱[預設情況下排除的欄位](#DefaultExcFields)。

![已分析欄位的資料詮釋檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_viewfields.gif)

**附註**：具有超過 500 個唯一值的維度不會被考慮用於分析（除非作者在「資料詮釋」設定中允許）。

所有使用者都可以查看有關當前分析中包含或排除哪些欄位的資訊。具有編輯權限的 Creator 和 Explorer 可以編輯「資料詮釋」用於統計分析的欄位。

## 查看「資料詮釋」分析的欄位

展開對標記值有貢獻的度量詮釋時，「資料指南」窗格的底部會顯示一個連結，表明分析中考慮的欄位數。

![含連結的資料詮釋以檢視與較高總和值相關的 23 個欄位中的 14 個欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_fieldslink.png)

按一下連結可查看當前統計分析中包含或排除的欄位清單。

當資料來源包含 1000 個以上未視覺化的維度或度量時，可能會看到一則警示，詢問是否希望「資料詮釋」考慮更多欄位。按一下「詮釋全部」，執行包含更多欄位的分析。分析可能需要更長時間才能完成。

#### 查看「資料詮釋」用於統計分析的欄位

1. [對儀表板、工作表或標記執行資料詮釋](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm#RunExD)。
2. 在「資料指南」窗格中的**對值有貢獻**下，按一下度量名稱。  
      
    ![詳細說明已分析標記的資料詮釋，其中突出顯示的文本描述了高於預期行程距離總和 8,800 的值。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_viewfields1.png)
3. 按一下窗格底部的_欄位數_連結。  
      
    ![詳細說明已分析標記的資料詮釋，其中突出顯示的文本為「12 of 23 fields」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_viewfields2.png)

## 變更用於統計分析的欄位

具有編輯權限的 Creator 和 Explorer 可以在「資料詮釋設定」對話方塊的「欄位」索引標籤中選取要從統計分析中包含或排除的欄位。

![「資料詮釋設定」視窗提供有關資料設定資訊，包括欄位和資料類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_settings.png)

當資料來源包含具有大量唯一值（最多 500 個）的維度時，不會考慮使用這些欄位進行分析。

#### 編輯「資料詮釋」用於統計分析的欄位

分析欄位的設定套用於資料來源層級。

1. 編輯檢視時在標記上執行「資料詮釋」。
2. 在「資料指南」窗格中，按一下窗格底部的設定圖示。或者，按一下「已分析欄位」檢視中的「編輯」（[如何開啟已分析欄位](#ViewAnalyzed)）。  
      
    ![「已分析欄位」窗格上的「編輯」按鈕。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_editfields.png)
3. 在「資料詮釋設定」對話框中，按一下「欄位」索引標籤。
4. 按一下欄位名稱旁邊的下拉箭頭，選取「自動」或「永不包含」，然後按一下「確定」。  
      
    請注意，要包含在分析中的欄位必須少於 500 個唯一值。  
      
    ![選取了一個度量的「資料詮釋設定」視窗，並展開下拉式功能表以顯示包含或排除該欄位的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_excludefield.png)

## 預設情況下排除的欄位

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>預設情況下排除的欄位</th><th>排除理由</th></tr></thead><tbody><tr><td><p>資料來源中有超過 1,000 個度量時，所有未視覺化的度量。</p><p>資料來源中有超過 1,000 個維度時，所有未視覺化的維度。</p></td><td><p>計算 1000 多個未視覺化度量或維度的詮釋可能需要更長的時間進行運算，有時需要幾分鐘的時間。預設情況下，初始分析會排除這些欄位，但是您可以選擇包含這些欄位，以進行進一步的分析。</p><p>在這種情況下，您可能會看到一則警示，詢問您是否希望「資料詮釋」考量更多欄位。按一下警示連結以獲取更多資訊。按一下<span class="uicontrol">「詮釋全部」</span>，執行包含更多欄位的分析。</p></td></tr><tr><td>使用幾何圖形、緯度或經度的欄位</td><td>幾何圖形、緯度或經度本身永遠無法做為詮釋。將緯度或經度列為詮釋的詮釋很可能是由於偽相關.，而不是可能的詮釋。</td></tr><tr><td>具有高基數的維度（具有 500 個以上成員的維度）</td><td><p>高基數維度的計算時間更長。不會考慮使用具有 500 個以上唯一值的維度進行分析。</p></td></tr><tr><td>群組、資料桶，或集合</td><td>目前不支援。</td></tr><tr><td>表計算</td><td>表計算的詳細資訊層級與檢視不同時，表計算無法進行分析。</td></tr><tr><td>無法算出平均值的未視覺化度量</td><td>無法算出平均值的未視覺化度量包括導出欄位的度量，其中計算運算式包含彙總（新增至工作表時顯示為 AGG() 欄位）。</td></tr><tr><td>離散度量和連續維度</td><td>目前不支援。</td></tr><tr><td>隱藏欄位</td><td>不適用。</td></tr><tr><td>具有錯誤的導出欄位</td><td>沒有可供分析的值。</td></tr></tbody></table>