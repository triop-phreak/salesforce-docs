---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 344bc1d6126d1b5823b566c5864dcbbb75343c2eccb424007dd584dd3f902ab5
title: 定義表結構
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_tableoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_tableoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8750d2f365512db08f0439d9e0334551867b59f3cf8efada4367da160be6398
description: Define table structure including aspect ratio, number format, and row/column attributes.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 定義表結構

除了標準格式設定之外，還有一些其他定義表結構的設定。可以透過選取「分析」\>「表配置」\>「進階」開啟「表選項」對話方塊，來修改這些設定。在其中可以指定縱橫比、預設數位格式、列和欄屬性以及檢視底部標籤的預設標籤方向。儘管這些設定應用於整個檢視，但可以使用「設定格式」窗格來覆蓋其中的某些設定。

## 設定縱橫比  

縱橫比指區寬度與區高度之比。可以選取將縱橫比約束為指定數量或完全不進行約束。不受約束的軸範圍可能十分有用，這意味著軸不必具有相同長度。

只要手動調整列或欄的大小，就不會約束縱橫比。縱橫比設定僅應用於列和欄架上都包含連續軸的檢視。名義軸不受縱橫比設定影響。

## 設定預設數位格式  

可以將小數位定義為預設為檢視中的數字顯示。如果選取「自動」，則 Tableau 會基於欄位中的資料自動確定小數位數。如果選取「手動」，您可以確定顯示最多 16 個小數位數。

## 設定列屬性  

從以下列屬性中選取：

- 最大列標籤層級數：確定在相同層級上合併標題之前可以新增到「列」架的欄位數。
    
    ![包含設定資料表屬性選項的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/definetables_table-dialog3.png)
    
    例如，如果將列標籤的最大層級數設定設定為 3，並將 5 個離散欄位放置於「列」架，則第一個、第二個和第三個列標題將顯示在相同標題中並以逗號分隔（他們將在相同的標題層級合併）。
    
    ![顯示客戶名稱、州、城市和郵遞區號的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/definetables_combined-row-labels.png)
    
    在此範例中，客戶名稱、區域、州/省、城市和郵遞區號是列架上的 5 個離散欄位。列標標籤的最大層級數設定為 3。在產生的檢視中，客戶名稱會與第一列的「區域」與「狀態」合併。
- 最大水平列標籤層級數：決定在表格大小不符合檢視的情況下，在自動將標題設為垂直方向（而不是水平方向）之前可置於「列」架上的欄位數。

## 設定欄屬性  

從以下欄屬性中選取：

- 最大列標籤層級數：確定在 Tableau 開始合併標籤之前可以置於「欄」架上的欄位數。例如，如果將列標籤的最大層級數設定設定為 8，並將 9 個離散欄位放置於「欄」架，則第一個和第二個欄標題將顯示在相同標題中並以逗號分隔（他們將在相同的標題層級合併）。
- 當存在垂直軸時在檢視底部顯示最內部層級：向檢視新增垂直軸時在檢視底部（不是頂端）顯示欄標題的最內部層級。
- 檢視底部標籤的預設方向：確定檢視底部的標籤在預設情況下是水準方向還是垂直方向。透過按鍵盤上的 Ctrl + L（在 Mac 上按 Command- L），可以在水準與垂直選項之間切換。