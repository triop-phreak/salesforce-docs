---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58638d1886b806951307f041dd9f522f466f6173a05902bfe25afc8b49cbc939
title: 在工作簿層級設定格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_workbook.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6f42e4c5649b428fc3704c908d662d9d8a5a57195cb1594d8434c17491d6c9e
description: Format fonts, titles, and lines at the workbook level for consistency across views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在工作簿層級設定格式

透過在工作簿層級而不是在工作表層級指定格式設定，您可以在工作簿內的每個檢視中快速變更字型、標題和連結的外觀。

例如，您可能希望使用特定字型、大小和色彩，以便所有檢視均遵循公司的品牌風格。您可能還想從檢視中刪除格線，或者透過增加圖元大小或色彩使它們更明顯。

您也可以變更工作簿使用的主題。主題控制像預設字型、色彩和線條粗細等專案。當您建立新工作簿時，該工作簿將自動使用採用了視覺最佳執行個體的 \[預設\] 主題。

## 變更工作簿中的線條  

您可以變更工作簿中所有檢視的每種類型的線，或者只能變更某些類型的線，例如趨勢線。您還可以停用某些類型的線，包括格線。

如果對工作簿的行設定進行變更，則 \[設定工作簿格式\] 窗格中該設定的旁邊將出現一個灰色的點。可以使用 \[重設為預設值\] 按鈕快速切換回預設設定。

在 Tableau，線條不透明度與線條色彩相關。如果您在工作簿層級設定線條的不透明度，則工作簿中的所有工作表都將接收工作簿對於該線條的色彩設定。如果需要變更線條不透明度並為某種線條類型維持不同的色彩設定，請在工作表層級（而不是工作簿層級）變更不透明度。

1. 在「格式」功能表上，選取工作簿。
2. \[設定工作簿格式\] 窗格替代了左側的 \[資料\] 窗格，並提供了一系列下拉清單，您可以在這些下拉清單中變更工作簿中的所有行設定。
    
    ![「設定工作簿格式」對話方塊中的「行格式設定」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/workbook_lines.png)

若要確認您的變更已應用於工作簿中的每個檢視，您可以使用縮圖。以右鍵按一下縮圖，然後選取 \[重新整理所有縮圖\] 。

## 變更工作簿中的字型

您可以變更工作簿中的所有字型，或者可以只變更某些區域的字型，例如只變更工作表標題的字型。

1. 在「格式」功能表上，選取工作簿。
2. \[設定工作簿格式\] 窗格替代了左側的 \[資料\] 窗格，並提供了一系列下拉清單，您可以在這些下拉清單中變更工作簿中的所有字型設定，以及工作表、故事和儀表板的標題字型設定。
    
    附註：若正在線上編輯工作簿，則右側會出現「設定工作簿格式」窗格。
    
    ![「設定工作簿格式」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/wksht_7.png)
    
    如果在工作表層級（例如篩選器卡或工作表標題）進行了字型變更，則在工作簿層級變更字型將會覆蓋這些變更。

## 升級或變更工作簿主題（僅限 Tableau Desktop）

如果工作簿設定為不是 \[預設\] 的其他主題，它將在從 Tableau 的一個版本升級到另一個版本的過程中保持該主題，但您可以輕鬆地將其變更為 \[預設\] 。相反，您可以將工作簿的主題從 \[預設\] 變更為之前的其他主題。

如果從版本 9.3 升級到版本 10.x，並且主題在版本 9.3 中設定為 \[預設\] ，則主題在版本 10.x 中將設定為 \[以前的\] 。切換到 \[預設\] 主題後，請檢查您的工作簿以確認各項的大小均正確。您可能需要進行一些手動調整。

1. 在 \[設定格式\] 功能表上，選取 \[工作簿主題\] 。
2. 選取一個主題。
    
    ![套用預設工作簿主題的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_workbook3.png)
    
    每個主題都與不同的 Tableau Desktop 版本關聯。
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">此工作簿主題...</th><th style="text-align: left;">與以下 Tableau 版本關聯...</th></tr><tr><td>流暢</td><td>版本 10.x 及更高版本</td></tr><tr><td>整潔</td><td>版本 8.0.x – 9.3.x</td></tr><tr><td>現代</td><td>版本 3.5 – 7.0.x</td></tr><tr><td>經典</td><td>版本 1.0 – 3.2</td></tr></tbody></table>

## 將工作簿重設為其預設設定

如果對工作簿的字型設定進行變更，則 \[設定工作簿格式\] 窗格中該設定的旁邊將出現一個灰色的點。可以使用 \[重設為預設值\] 按鈕快速切換回預設設定。

1. 在「格式」功能表上，選取工作簿。
2. 在 \[設定工作簿格式\] 窗格中，按一下 \[重設為預設值\] 。
    
    ![「設定工作簿格式」對話方塊，其中「工作表標題」設定為 Verdana 15 磅。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_reset_defaults.png)

## 此區段的其他文章