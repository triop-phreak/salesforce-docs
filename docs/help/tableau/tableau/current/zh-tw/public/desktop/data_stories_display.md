---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a2646883c38771fef50c7133b4229041f8f72162a408e1b02f56c38391fe7dd
title: 設定 Tableau 資料故事設定：顯示
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e18a2f493e0216ceb839d1b176e98756fa0c751f0808d7097430598d5c55529
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定 Tableau 資料故事設定：顯示

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

可以設定 Tableau 資料故事中文字的顯示方式，例如字型色彩和大小。還可以選擇您的故事是使用項目符號清單還是段落。

## 為您的故事設定顯示

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)
2. 在儀表板中，按一下資料故事物件左上角的「設定」圖示。
3. 在「資料故事」對話方塊中，按一下「顯示」索引標籤。
4. 選擇您希望故事結構是項目符號還是段落 。
5. 選擇字體大小。
6. 挑選代表好的和壞的變更（可用於連續的故事）的色彩。
7. 選擇是否使用「動態排序」。
8. 選擇是否使用「緊縮檢視」。
9. 按一下「儲存」。

## 了解何時使用故事顯示設定

要使用色彩，您的故事必須是連續的。使用色彩時，可以從調色板中選擇色彩來表示好的變化和壞的變更。為了讓您的故事了解變更是好是壞，必須在「特性」索引標籤中為較大的值指派意義。更多資訊請參閱[設定 Tableau 資料故事：特性](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_characteristics.htm)。設定顯示後，樣式和色彩將根據趨勢線或細分分析的閾值套用到您的故事中。

如果開啟動態排序 ，那麼會將故事中度量的見解會從最好的平均值到最差的平均值動態排序。如果已經有要保持的順序，請關閉動態排序 。

如果開啟緊縮檢視 ，則會從您的故事中移除額外的空間。如果儀表板中沒有太多額外空間或儀表板中有多個資料故事物件，這將很有幫助。