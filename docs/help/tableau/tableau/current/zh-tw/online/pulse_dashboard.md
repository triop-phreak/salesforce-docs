---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c96aaa29460078812750f5e3b5e158240a20ed225264b608fee578cb684df46
title: 使用 Tableau Pulse 指標和儀表板
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5000e1e6e922d06933a020bed23eac9c28cad9a525957f792af279bb1e644a67
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用 Tableau Pulse 指標和儀表板

使用 Pulse 儀表板物件將 Tableau Pulse 指標帶入儀表板，並根據儀表板中使用的資料建立建議指標。

## 向儀表板中新增指標

若要在儀表板中與其他內容一起顯示指標，請新增 Pulse 指標物件。可新增至儀表板的指標是那些連線到工作簿所使用的相同已發佈資料來源的指標。有關儀表板物件詳情，請參閱[新增儀表板物件並設定其選項](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_create.htm#add-dashboard-objects-and-set-their-options)。

1. 在儀表板上的「物件」區段中，將 Pulse 指標物件拖曳到儀表板。
2. 選取指標定義以查看基於該定義的指標清單。如果未顯示指標定義，請在 Tableau Pulse 中建立一個。
3. 選取指標。
4. 對於指標顯示，選擇是顯示完整卡還是壓縮卡。
5. 若要讓指標樣式與 Tableau Pulse 首頁上的卡片樣式相同，請啟用「使用 Tableau Pulse 樣式」。Tableau Pulse 風格增加了圓角和凸起的邊框。如果沒有此樣式選項，儀表板上的指標將類似於其他無邊框儀表板物件。
6. 若要在使用者選取儀表板篩選器時篩選指標，請開啟回應篩選器選取。要了解哪些篩選器適用於 Pulse 指標，請參閱[儀表板篩選器如何影響 Pulse 指標](#filters)。
7. 要將指標卡連結到 Tableau Pulse 見解探索頁面，請開啟連結至 Tableau Pulse。此連結會在新的索引標籤中開啟。
8. 選取新增到儀表板。

新增 Pulse 指標物件後，可以透過選取設定來從物件的內容功能表變更指標或調整設定。

![儀表板物件內容功能表](/tableau/current/zh-tw/online/zh-tw/Img/pulse_dashboard_object_configure.png)

### 儀表板篩選器如何影響 Pulse 指標

為了讓 Pulse 指標回應儀表板篩選器，篩選器必須滿足特定條件。

- 篩選器來自指標定義連線的相同資料來源。
- 該篩選器是指標定義上的可調整指標篩選器。
- 篩選器是一個維度。儀表板中的時間和度量篩選器不會篩選 Pulse 指標。
- 篩選器是透過公開的篩選器（請參閱[在檢視中顯示互動式篩選器](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#ShowFilter)）或透過在標記或標頭上選取「僅保留」或「排除」（請參閱[選取以保留或排除檢視中的資料點](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#SelectData)）來套用。在試算表之間傳送資訊的篩選器動作（請參閱[篩選器動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_filter.htm)）不會篩選 Pulse 指標。

如果儀表板上的同一維度有多個篩選器，Pulse 指標會根據這些規則回應篩選器組合。

- 如果一組篩選器同時包含值或同時排除值，則組合的所選值集會套用至指標。因此，如果篩選器 1 包含值 A 和 B，且篩選器 2 包含值 B 和 C，則 A、B 和 C 的篩選器會套用至指標。
- 如果篩選器 1 包括一組值，並且篩選器 2 排除了同一組值，則篩選器將被取消，並且不會將任何篩選器套用到指標。
- 如果篩選器 1 包含值，篩選器 2 排除值，並且值不相同，則不會抵消的值將套用至指標。因此，如果篩選器 1 包括 A、B 和 C，並且篩選器 2 排除 A 和 B，則只包括的值是 C。
- 如果選取篩選器 1 的所有值（包括或排除），則視為與無篩選器相同。因此，只有已進行選取的篩選器 2 才適用於指標。

## 查看儀表板的建議指標

要在建立指標定義時搶佔先機，可以從為儀表板顯示的建議指標清單中建立指標定義。

1. 檢視要從中建立指標定義的儀表板時，選取工具列中的資料指南按鈕。
2. 在儀表板上，選取具有要使用資料的視覺效果。
    
    資料指南會顯示此視覺效果的建議指標。根據視覺效果中的資料與指標要求的契合程度，您可能看不到建議的指標。若資料指南無法建議完整的指標，它會顯示建議的度量或維度，或用於連線的主要資料來源。  
      
    ![顯示建議指標的資料指南窗格](/tableau/current/zh-tw/online/zh-tw/Img/pulse_data_guide_bootstrapping.png)
3. 選取一個建議以在 Tableau Pulse 中進行設定。
4. Tableau Pulse 定義編輯器中會預先填入該建議。若要完成定義設定，請參閱[設定核心定義](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#create)。