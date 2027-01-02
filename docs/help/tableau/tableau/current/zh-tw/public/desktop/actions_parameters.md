---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8daed5f52363426aff8ffadcafe4ca03281e70e8270032de2899e2241fed4b5
title: 參數動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a21000cdc6c1a86e80c6ef7ca06a3eb0628789b1068c9174af775e00148ec964
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 參數動作

使用參數動作，讓您的對象透過與是節效果直接互動的方式來變更參數值，例如按一下或選取標記。您可以使用帶參考線、計算、篩選條件以及 SQL 查詢的參數動作，並且自訂您在視覺效果中顯示資料的方式。

參數動作為不使用計算即可建立摘要值和統計資料開啟新的可能性。您可以設定參數動作，以便讓使用者選取自動彙總為單個參數值的多個標記。例如，參數動作可以顯示當前選定標記的 AVG(Sales) 或 COUNTD(Orders)。

有關如何使用參數動作的範例，請參閱[參數動作範例](#Examples)。

![目前參數動作可以顯示當前選定標記的 AVG(Sales) 或 COUNTD(Orders)。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter_actions_overview.gif)

可以在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中建立參數動作。

當您定義參數動作時，其中必須包含：

- 其套用至的來源工作表或工作表。
- 執行動作的使用者行為（暫留、選取或功能表）。
- 目標參數、來源欄位和相應的彙總（如果適用）。

還必須在視覺效果的某些部分中引用在動作中引用的參數。您可以使用不同的方式執行這項操作，例如參考已計算欄位中的參數或在 viz 中使用的參考線。您還可以組建一個使用參數動作中引用的來源欄位的檢視。

## 建立參數動作的一般步驟

1. 建立一個或多個參數。有關詳情，請參閱[建立參數](https://help.tableau.com/current/public/desktop/zh-tw/parameters_create.htm)。
2. **可選**：根據您要讓使用者進行分析的行為，您可能會想要建立使用參數的導出欄位。有關建立導出欄位的詳情，請參閱[建立計算欄位](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_create.htm#Create)。
3. 建立將使用參數動作的視覺效果。
    
    例如，如果您建立使用參數的導出欄位，請使用該導出欄位組建檢視。或者，將您計劃要與參數繫結的欄位拖曳到檢視中。
4. 建立使用參數的[參數動作](#Create)。您可以針對不同目的建立多個參數動作。參數動作必須參照視覺效果的工作表名稱、參數名稱，以及參數所要關聯的來源欄位。
5. 測試參數動作，並視需要調整其設定或視覺效果中的其他相關元素，以取得您希望受眾經驗的行為。

**附註**：開始在參數動作中使用參數之前，瞭解如何在 Tableau 中使用參數很有用。有關詳情：

- 請參閱[建立參數](https://help.tableau.com/current/public/desktop/zh-tw/parameters_create.htm)說明主題和相關參數主題。
- 請參閱 Tableau [部落格](https://www.tableau.com/zh-tw/about/blog)上的[使用參數新增多個檢視至您的視覺效果](http://www.tableau.com/zh-tw/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767)，以及 [Data School](https://www.thedataschool.co.uk/) 網站上有關如何使用參數的眾多實用主題，例如[建立參數的 4 個步驟](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/)。
- 如需深入展示，請觀看[參數|哦，您要去的地方！](https://youtu.be/Xk9HnpmWtsU)（45分鐘）。

## 建立參數動作

1. 在工作表中，選取「工作表」>「動作」。在儀表板中，選取「儀表板」\>「動作」。
2. 在「動作」對話方塊中，按一下「新增動作」，然後選取「變更參數」。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_add.png)
3. 在「動作」對話方塊中，指定有意義的動作名稱。
4. 選取源工作表或資料來源。預設情況下，將選取目前工作表。如果選取資料來源或儀表板，可選取其中的單個工作表。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter-action-update3.png)
5. 選取使用者執行動作將採用的方式。
    
    - 暫留 - 當使用者滑鼠游標暫留在標記上時執行。此外，也會公開標記工具提示中的動作選項。
    - 選取 - 當使用者按一下標記或在檢視中選取多個標記時執行。
    - 功能表 - 使用者以右鍵按一下（macOS：Control-按一下）檢視中選定的標記，然後在上下文功能表中選取一個選項時執行。此外，也會公開標記工具提示中的動作選項。
6. 在「目標」下，指定目標參數和來源欄位。工作簿中的所有參數均在「參數」清單中可用。
    
    若要讓使用者選取彙總到單個參數值的多個標記，請選取彙總類型。
    
    **附註**：如果您希望使用者能夠選取多個標記，您將需要選取彙總。如果將「彙總」設定為「無」，並且選取包含來源欄位的不同值的多個標記，則不會執行參數動作。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter-action-update1.png)
    
    您為參數動作選取的彙總與檢視中的該欄位所使用的彙總不同。例如，您可以建立使用 SUM(Sales) 的檢視，但將參數動作中引用的銷售來源欄位設定為使用 Average 進行彙總。請注意，如果您隨後將檢視中銷售欄位的彙總變更為 AVG(Sales)，則需要更新參數動作以再次引用銷售欄位。
7. 指定清除選取項目後將執行的動作。
    
    - 保留目前值 - 目前參數值將保留在檢視中。
    - 將值設定為 - 參數值將還原為指定的值。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter-action-update2.png)
8. 按一下「確定」以儲存變更並返回檢視。
9. 透過與視覺效果互動測試參數動作。稍微調整動作的某些設定以視需要調整行為。

## 參數動作範例

下列範例示範如何使用參數動作，但這些僅僅是可能出現的情況的開始。若要進一步遵循，這有助於熟悉建立和使用參數及導出欄位。如需更多資訊，請參閱[建立參數](https://help.tableau.com/current/public/desktop/zh-tw/parameters_create.htm)和[建立計算欄位](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_create.htm#Create)。

如需如何使用參數動作的其他範例，請參閱：

- [使用參數動作的方式和時間](https://www.tableau.com/zh-tw/about/blog/2019/5/parameter-actions-extend-interactivity)
- [參數動作：KPI 導覽器](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [參數動作：逐年比較](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [參數動作：分層分析](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [參數動作：串聯](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- Tableau Visionary Ryan Sleeper 在 [PlayfairData](https://playfairdata.com/) 網站上提供的 [3 種使用 Tableau 參數動作的創意方式](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/)。
- Tableau Visionary Joshua Milligan 在 [VizPainter](https://vizpainter.com/) 網站上提供的 [Tableau 參數動作預覽](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/)。

### 使參考線動態化

此範例示範如何使用參數動作以互動方式更新參考線，而無需使用計算。

參考線提供一種便捷的方式來比較視覺效果中的值。然後，您可以使用參數動作使參考線動態化。您可以將參考線與參數相關聯，然後使用參數動作使參數具有交互性。當使用者與檢視互動時，參考線會自動更新，以向資料提供更多內容。

![更新可視效果上的參數動作。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_reflineupdate.gif)

此檢視中使用下列欄位。

![顯示四個不同市場中蘋果、柑橘類水果和梨子在六個月內的銷售價值的時間序列折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_fields.png)

動態參考線範例詳細資料

1. 建立參數。參數名為_「Threshold」_。資料類型設為 Float。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_reflineparam.png)
2. 建立使用 Threshold 參數的參考線。標籤設為 Value。「填滿下方」選項設為淺灰色。

![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_referenceline.png)

4. 建立參數動作。此動作參考 Threshold 參數和 Values 欄位。在 Hover 上執行動作。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_reflineaction.png)
5. 測試工作表中的參數動作。將滑鼠指針暫留在檢視中的標記上會更新參考線，以查看該值如何與其他資料類別一起顯示在內容中。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter_actions_reflinetest.gif)

### 顯示選擇性階層

此範例示範如何使用導出欄位參照的參數動作，以便讓您的受眾控制要在檢視中顯示的資訊。

![目前參數動作可以顯示當前選定標記的 AVG(Sales) 或 COUNTD(Orders)。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter_actions_overview.gif)

參數的一個常見用法是使用參數來變更計算中的輸入值。此範例使用用於水果類型的參數 _ChooseAType_，以及傳回水果類型的變數的導出欄位_品種_。導出欄位已新增至檢視，而非初始欄位_水果品種_。使用者可以使用參數控件選取水果類型以變更顯示的水果類型和品種。

![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_example_display1.png)

使用帶計算以及參數控件的參數，以交互方式變更參數值。

這是一種讓使用者瀏覽檢視中資料的方法。參數動作使這種情況成為可能，但新增了功能和優點。建立參數動作時，根據與檢視中的標記交互的使用者更新參數值：

- 與 viz 進行的使用者互動更為自然。您的使用者可以繼續瀏覽資料的流程。您的使用者可以在 viz 中暫留滑鼠指針或按一下來更新參數值，而不需與參數控件互動。
- 如果未來有時候更新資料來源，並且新增更多水果類型和水果品種，則那些值會自動顯示在 viz 中，並且會自動提供給參數。

若要合併參數動作，此範例會使用由水果類型名稱組成的第二張工作表（_水果類型_）。兩張工作表（_水果類型_和_品種_）會合併為儀表板（_水果_）。

選擇性階層範例詳細資料

1. 上圖中顯示的工作簿使用 _ChooseAType_ 參數和 _Varieties_ 導出欄位。
    
    將 _ChooseAType_ 參數設定為允許_所有值_。
    
    ![編輯「參數」對話方塊，其中包含名稱、資料類型、當前值、顯示格式和允許值欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_display5.png)
    
    _Varieties_ 導出欄位引用 _ChooseAType_ 參數，以根據為_水果類型_選取的當前值顯示_水果品種_欄位中的值。
    
    ![用於建立計算欄位的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_display6.png)
2. 工作簿使用名為 _Select Fruit_ 的參數動作。若要建立參數動作，作者按一下工作表，然後選取「工作簿」\>「動作」\>「新增動作」\>「變更參數」。
    
    動作使用水果資料來源。由於參數和計算均需要注意_水果類型_欄位才能運作，因此需要選取_水果類型_和_品種_工作表。
    
    ![編輯「參數動作」對話方塊，其中包含用於命名、選擇來源工作表與執行動作的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_display3.png)
    
    參數 _ChooseAType_ 與_水果類型_欄位相關聯。只要使用者將滑鼠指針暫留在_水果_儀表板或_水果類型_工作表中的水果類型文字上，參數動作就會執行。
    
    在_「品種」_工作表中，_「水果類型」_欄位在列架上，但是取消選中該欄位的「顯示標頭」選項，以便將水果類型標籤從此檢視中移除。
    
    ![顯示每個水果品種的每週銷售量的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameter_display4.png)
3. 測試水果儀表板中的參數動作。將滑鼠指針暫留在水果類型上會更新檢視以顯示該水果的品種。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter_actions_display7.gif)

### 顯示選取標記的摘要資料

取得資料子集的摘要統計資料是很重要的分析工具。此範例顯示如何使用所選標記的彙總參數動作，自動產生摘要資料。

名為 Options 的工作表檢視顯示水果品種及其預期市場。

![顯示不同賣點上各種水果的平均價格的形狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata1.png)

SUM(Values) 欄位需要存在於兩個工作表上，參數才能運作。SUM(Values) 位於此檢視中標記卡片中的「詳細資訊」上。

上一個選項檢視將用作第二個檢視的選取器，這是一個散佈圖，它根據總值和數量繪製相同的標記。SUM(Values) 位於此檢視中的「列」上。

![顯示所售水果的價值和數量之間關係的散點圖，並使用色彩編碼代表水果品種和市場。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata2.png)

參數動作將用於使兩個檢視在儀表板中一起運作。

![用於使兩個檢視在儀表板中一起工作的參數動作。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata_dashboard.gif)

摘要資料範例詳細資訊

1. 建立參數。此參數名為 _Average Value_。資料類型設為 Float。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summary_parameter.png)
2. 建立使用 Average Value 參數的參考線。標籤設定為 Custom，帶文字 "Average value: <Value>"。「線條」選項設定為棕色。

![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summary_refline.png)

4. 將兩個工作表結合在儀表板中。若要建立參數動作，按一下儀表板標籤，然後選取「儀表板」\>「動作」\>「新增動作」\>「變更參數」。

動作名為 _Average Value_。目標參數會參照 Average Value 參數。來源欄位設定為 SUM(Values) （水果）。

彙總的設定使摘要統計資訊發揮作用。透過選取「平均數」、「中位數」、「計數」等，可以將參數設定為使用您選取的統計資訊進行更新。

彙總設為平均值。也請注意，檢視中來源欄位的彙總可以不同於用於參數動作的彙總。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata_createaction.png)

您也可以為在「選項」檢視中選取的標記建立反白顯示動作。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata_highlightaction.png)

11. 測試儀表板中的參數動作。當您選取標頭及標記時，參考線會動態更新，並顯示數值的平均值。
    
    ![參數動作範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_parameters_summarydata_test.gif)