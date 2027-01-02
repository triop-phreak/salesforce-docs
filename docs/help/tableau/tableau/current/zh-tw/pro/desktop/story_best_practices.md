---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe3c5877b374c9a441fe07f7b486942f5f1661476d387c27cf0df1cb95a8dc53
title: 講述精彩故事的最佳做法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dc1bb706d42bc1d2c1087db10b5930c528c146c5c35002863d4354986e16bd7
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 講述精彩故事的最佳做法

一個好的資料故事可以使資料和事實生動有趣。使用本文獲取有關搭配使用 Tableau 故事點功能的最佳做法的提示。

## 您的故事的目的是什麼？

在開始組建故事之前，請花一些時間思考故事的用途以及您希望的 Viewer（檢視者）旅程。這是一個行動號召、一個簡單的敘事，還是您要提出一個案例？

如果您要提出案例，請決定是否要顯示最終得出結論的資料點，或者從結論開始，然後顯示支援資料點。後一種方法對於忙碌的受眾很有效。

最後，首先在紙上或白板上描繪您的故事，這可以幫助您快速識別您的序列問題。

## 資料故事的七種類型

當您使用故事功能時，您將要組建點序列。每個點都可以包含檢視、儀表板，或者甚至只包含文字。一些故事在整個故事中顯示相同的檢視，並且將文字注釋和不同的篩選器應用於不同的點以支援敘事模式。

下表描述了您可以採用的七種不同的資料故事方法，並為每種方法提供了範例。Tableau Public 上的[資料故事範例工作簿](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes)中也說明了每種資料故事類型。單個故事也可以使用多種方法 - 請參閱[範例 - 一個調查趨勢的故事](https://help.tableau.com/current/pro/desktop/zh-tw/story_example.htm)。

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>資料故事類型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>描述</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_changeovertime.png" alt="隨時間推移的資料故事類型。"></p><p style="text-align: center;">隨著時間而改變</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：使用年表來說明一個趨勢。</p><p><b>開頭討論</b>：為什麼會發生這種情況，為什麼會一直發生？我們能做什麼來阻止或促使這種情況發生？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_drilldown.png" alt="向下切入資料故事類型。"></p><p style="text-align: center;">向下切入查詢</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：設定上下文，以便您的受眾更好地瞭解特定類別中發生的事件。</p><p><b>開頭討論</b>：為什麼這個人、地點或事件與眾不同？如何比較這個人、地點或事件的表現？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_zoomout.png" alt="縮小資料故事類型。"></p><p style="text-align: center;">縮小</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：描述您的受眾關注的內容與大局的關係。</p><p><b>開頭的討論</b>：您關注的內容與大局相比會是怎樣？一個方面對大局有什麼影響？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_contrast.png" alt="顯示兩個主題之間對比的資料故事。"></p><p style="text-align: center;">對比</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：表明兩個或多個主題的差異。</p><p><b>開頭討論</b>：這些項為什麼會不同？我們如何能使 A 表現得像 B？我們應該關注哪個方面，哪個方面做得很好？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_intersections.png" alt="交叉點資料故事類型。"></p><p style="text-align: center;">十字路口</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：當一種類別超過另一種類別時突出重要的轉變。</p><p><b>開頭討論</b>：是什麼原因導致這些轉變？這些轉變是好還是壞？這些轉變如何影響我們排程的其他方面？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_factors.png" alt="因素資料故事類型。"></p><p style="text-align: center;">因素</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>其作用</b>：透過將主題分成不同類型或類別來解釋主題。</p><p><b>開頭討論</b>：是否存在我們應該更多關注的一個特定類別？這些項對我們關注的指標有多大的影響？</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_outliers.png" alt="極端值資料故事類型。"></p><p style="text-align: center;">離群值</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>其作用</b>：顯示異常或事件的特別異常之處。</p><p><b>開頭討論</b>：為什麼此項不同？</p></td></tr></tbody></table>

## 保持簡單

一個常見的錯誤是試圖將太多的檢視和儀表板嵌入到單一故事中。結果，Viewer（檢視者）要理解的故事點太多。

每個故事點的清晰度也很重要。退後一步，從一個從未見過您的故事的人的角度去考慮您的故事。每個元素都應該有用。如果不需要說明、標題、圖例或格線，請刪除它們！

<table class="table--plain"><tbody><tr><th style="text-align: center;">之前</th><th style="text-align: center;">之後</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_declutter_before.png" alt="混亂的資料故事。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/story_best_practices_declutter_after.png" alt="整潔的資料故事。"></td></tr></tbody></table>

## 在儀表板中使用 \[適合\]

儀表板是 Tableau 故事中的常見群組成部分。對於排程包括在故事中的儀表板，您可以使用 \[儀表板\] 窗格上 \[大小\] 下面的 \[適合\] 選項。它會調整您的儀表板大小，以使其大小適合您要建立的故事。

![下拉式功能表，列出顯示儀表板的固定大小。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/story_fit_to_story.png)

## 排程快速載入時間

即使發佈後需要太長時間來載入，這對世界上最精彩的故事也不會有太大的影響。人們發現長時間的等待令人沮喪。

篩選是載入時間長的常見原因。雖然篩選器能夠有效地限制正在分析的資料量，但是它們也會影響查詢效能。例如， \[排除\] 篩選器往往比 \[只保留\] 篩選器慢。這是因為 \[排除\] 篩選器會載入維度的所有資料，而不只是您要保留的資料。知道[Tableau 的操作順序](https://help.tableau.com/current/pro/desktop/zh-tw/order_of_operations.htm)也可以減少您的載入時間。

在資料準備階段，您作為作者甚至要在您建立第一個檢視或故事之前開始做一些最關鍵的效能決策。花一點時間熟悉您要使用的資料。請參閱 Tableau Desktop 線上說明中的[在資料庫層級瞭解您的資料](https://help.tableau.com/current/pro/desktop/zh-tw/perf_data.htm)和[測試您的資料並使用擷取](https://help.tableau.com/current/pro/desktop/zh-tw/perf_extracts.htm)，以獲得有關要尋找的內容和處理資料的智慧方式的提示。