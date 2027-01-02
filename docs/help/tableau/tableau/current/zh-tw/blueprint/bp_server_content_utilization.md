---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cdd1984eeaaf1e67fd89943241d123573c83e09d45f7ac03dd26d430dff1fe0
title: Tableau 內容使用率
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e35481a24c3c13c355a0cd45eee10e41b0faef672469ca7fe3f6e3a3c52a73d
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[跳至主要內容](#main-content)

# Tableau 內容使用率

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

利用率可以反映資料視覺化內容是否有效地被使用在業務決策中，不過我們無法僅透過「到檢視的流量」來全面瞭解情況。檢視此資料時，應結合 [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_zh-TW.xlsx) 的「使用情況」索引標籤上記錄的預期受眾規模來加以考量。Tableau Server 部署將使用 Tableau Server 存放庫搭配 [Tableau Server 見解](https://github.com/tableau/community-tableau-server-insights)來[建立自訂檢視](https://help.tableau.com/current/server/zh-tw/adminview_postgres.htm)。Tableau Cloud 站台管理員可以存取稱為[管理員洞察](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)的精選資料來源。

例如，如果「已發佈資料來源」的受眾每天有 500 位使用者，至少應每天使用一次，則我們可以預期「到檢視的流量」儀表板在一個月內顯示大約 10,000 個檢視（20 個工作日 \* 500 位使用者）。現在，如果每天有 250 個人檢視儀表板兩次，則您的參與為 50%，這就是您瞭解資訊是否相關、是否存在技能差距或一半的受眾並未意識到儀表板有助於自己完成工作的線索。

對於發佈至 Tableau Server 的內容，個別內容建立者可以透過懸停在工作簿的縮圖上，或從功能表中選取「哪些人曾經看見此檢視」，在迷你圖工具提示中檢視其內容的使用情況。在 Tableau Cloud 中，您可以透過使用 TS 事件管理員洞察資料來源來瞭解存取視覺效果的人員。如需 Tableau Cloud 管理員洞察的詳細資訊，請參閱[探索資料來源](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm#explore-the-data-sources)。

![顯示內容使用的工具提示。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_272x170.png) ![「誰看過此檢視」功能表選項可檢視內容使用。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_1_257x164.png)

內容利用率

1. 在站台或專案中，檢視流量是多少？（每月）- 瞭解站台和專案的使用趨勢將有助於您瞭解成長情況或其他社群活動是否可以向使用者介紹可用內容。您可以在下方看見專案中以紅色表示的流量急劇下降，而底部的其餘色彩則是平坦的。在 Tableau Server 見解和 Tableau Cloud 管理員洞察中使用 TS 事件。

![按項目顯示六個月內檢視流量的折線圖。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_2.png)

1. 過去 180 天與 30 天的觀看流量是多少？（每月）- 應根據一段時間內的活動閾值對低檢視流量檢視進行審核和封存。如果內容已發佈但未檢視，則它正在消耗系統資源，並可能使得使用者更難找到更有關的內容。在下列範例中，過去 30 天內僅存取三個儀表板（橘色）。在 Tableau Server 見解中使用 TS 內容。注意：Tableau Cloud 管理員洞察包括 90 天的資料。對於 Tableau Cloud，您應該使用 TS 事件衡量過去 90 天與 30 天內存取的檢視數。

![顯示過去 180 和 30 天內的檢視次數的水平長條圖。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_3.png)

1. 與存取事件有關的工作簿受眾人數是多少？（每月）- 在確定新內容的使用情況時，您應該估計特定工作簿的受眾人數。透過將不同的取用者人數與存取事件的數量進行比較，您可以瞭解內容的影響。如果左下角的內容（低受眾/低流量）的內容不再有用，則應進行審核並移除。在 Tableau Server 見解和 Tableau Cloud 管理員洞察中使用 TS 事件。

![直觀展示受眾與檢視次數之間關係的氣泡圖。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_4_318x255.png)

1. 與存取事件有關的資料來源受眾人數是多少？（每月）- 與上個範例類似，在確定新內容的使用情況時，您應該估計特定資料來源的受眾人數。透過將不同的取用者人數與存取事件的數量進行比較，您可以瞭解內容的影響。如果左下角的內容（低受眾/低流量）的內容不再有用，則應進行審核並移除。在 Tableau Server 見解和 Tableau Cloud 管理員洞察中使用 TS 事件。

![直觀表示受眾與資料來源存取之間關係的氣泡圖。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_5_304x284.png)

1. 哪些人建立/擁有內容？（每月）- 建立和共享內容的使用者正在實現組織的現代分析願景。若要瞭解有哪些人正在向 Tableau 發佈內容，請檢視專案、工作簿以及經過認證和未經認證的資料來源擁有者。在 Tableau Server 見解和 Tableau Cloud 管理員洞察中使用 TS 使用者。

![顯示每個使用者擁有的項目、工作簿、經過認證的資料來源和資料來源計數的長條圖。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_content_utilization_6.png)