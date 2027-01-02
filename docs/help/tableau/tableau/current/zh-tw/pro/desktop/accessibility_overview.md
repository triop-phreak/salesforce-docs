---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98af055bbf2185c88d6ff5445961c6cda200bb0edf432b8c52f32c9d7bfb8e4b
title: 組建無障礙資料檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9303438924f8f745bc96776931c85b199ca42582313e0eec446f81fd2dfd7240
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建無障礙資料檢視

可以使用 Tableau 來建立符合 Web 內容協助工具準則 (WCAG 2.2 AA) 的儀表板。如果希望讓盡可能多的使用者可存取儀表板，或者作業須遵守[美國 508 無障礙規範](https://www.section508.gov/)或其他與無障礙使用相關的法律和法規，這將非常有用。這包括組建可供使用螢幕助讀程式、盲文鍵盤和僅鍵盤巡覽等工具的使用者存取的檢視。

## 支援協助工具的檢視控制項

可以使用 Tableau Desktop 建立可存取的檢視，其中包含符合 Web 內容無障礙使用指南 (WCAG 2.2 AA) 的元素，然後發佈該檢視，並將其內嵌到同樣符合 WCAG 2.2 AA 的網頁中。

以下範例顯示了一個具有散佈圖的檢視，並包含可改善無障礙使用的各種元素。有關詳情，請參閱[設計無障礙檢視的最佳做法](https://help.tableau.com/current/pro/desktop/zh-tw/accessibility_best_practice.htm)和[製作無障礙檢視](https://help.tableau.com/current/pro/desktop/zh-tw/accessibility_create_view.htm)。

![具有編號為 1-8 的可存取元素標註的散佈圖](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/accessibility_callout1.png)  
標題 (1)、單一值和多個值篩選器 (2)、分類圖例 (3)、說明文字 (4)、索引標籤 (5)、視覺效果的替代文字 (6)、色盲調色板 (7)、檢視資料視窗 (8)。  

**附註：** 色盲調色板可幫助您選取有視覺障礙的使用者可識別的色彩。為不同的維度值分配色彩時，請確保提供這些色彩足夠的對比度，並且在深淡色譜上彼此不太近。

## 可實現易存取檢視的其他支援措施

除了插圖中所示的控制項外，Tableau 還支援使用以下功能來幫助您建立易存取的檢視：

- 鍵盤巡覽
- 輔助技術的程式設計上下文（使用 ARIA 角色）
- 圖表和視覺效果的文字等效項
- 對比度標準合規性
- 針對嵌入檢視登入到 Tableau Server 時的驗證
- 視覺效果的替代文字（Tableau Cloud 版本 23.2 及更高版本）

**附註：**若使用需要驗證的資料來源，可以在發佈時為資料來源內嵌認證，以防止顯示驗證頁面，並讓其更易於存取。有關如何為資料來源內嵌認證的資訊，請參閱[設定認證以存取您發佈的資料](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm)的「設定驗證類型」和「內嵌密碼」部分。

## 其他資源

在針對協助工具設計檢視時，以下外部資源可為您提供幫助。

- [Web 內容無障礙使用指南](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [色彩對比提示和工具](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [色彩對比分析器](https://www.paciellogroup.com/resources/contrastanalyser/)

**免責聲明：**儘管我們盡最大努力確保外部網站的連結保持正確、最新並相關，但 Tableau 對於外部提供商所維護的頁面的準確性或新鮮度不擔負任何責任。請與外部網站聯絡來獲取其內容相關問題的答案。

有關如何建立易存取檢視的資訊、準則和範例，請參閱此部分中的以下主題。

## 此區段的其他文章