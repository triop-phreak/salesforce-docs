---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34ee9fafa0ef2aafad3d95d65eb485d7b409235eda65daf1a8a8a9867c92b577
title: 使用動態區域可見性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f4702da2cec6d6a42932e06db2cdc4bc5c81c7908b074690a7c6239c98333de
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用動態區域可見性

儀表板空間很珍貴，尤其想要逐漸揭示有關資料見解的時候。藉由動態區域可見性，可以根據欄位或參數的值隱藏或顯示區域（平鋪或浮動儀表板元素）。進行互動時，儀表板上的區域會出現或消失。結果是一個不會影響所需配置的動態儀表板。

雖然可以[按一下儀表板上的按鈕來顯示或隱藏物件](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_create.htm#Show)，但動態區域可見性允許自動顯示和隱藏物件。這對於有不同使用者群組使用的儀表板是理想的。例如，您可能希望在不同使用者群組存取儀表板時向他們顯示不同的區域。

您可以將動態區域可見性與[參數動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_parameters.htm)一起使用。例如，使用者按一下視覺效果上的標記時，會出現以前隱藏的區域。這對於複雜的儀表板來說很理想，因為它允許選擇何時顯示更深層次的資料。

## 支援的欄位類型

要用於動態區域可見性，欄位或參數必須是：

- 布林值。
- 單值。
- 獨立於視覺效果，代表該欄位傳回一個獨立於視覺效果結構的常數值，例如固定詳細層級 (LOD) 計算。

## 設定動態儀表板區域

以下範例有兩個使用[Superstore 資料](https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-connect.htm)的工作表：第一個工作表具有按類別銷售的長條圖，第二個工作表具有按子類別銷售的長條圖。使用動態區域可見性，只有在按類別銷售區域中按一下標記後，第二個工作表才可見。此範例依賴於布林值計算欄位，該欄位用作參數動作的來源欄位。對於要用作參數動作來源欄位的計算，必須將計算新增到標記卡中。

1. 在「按類別的銷售」工作表中，[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。在此範例中，參數「資料」類型必須設定為「布林值」 。
2. 在「按類別的銷售」工作表中，[建立計算欄位](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_formulas.htm)。此範例使用以下計算：`True`
3. 在「按類別的銷售」工作表上，將建立的計算拖曳到標記卡上的「詳情」。
4. 建立儀表板。
5. 將希望一直顯示的工作表拖曳到儀表板上。在範例中，我們希望「按類別的銷售」可見。
6. 在儀表板中，按一下「按類別的銷售」區域（儀表板物件）。然後，從儀表板上的工作表功能表中，[建立參數動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_parameters.htm)。此範例使用以下「變更參數」動作：  
    來源工作表設定為使用建立的儀表板和「類別銷售」工作表。  
    目標參數是建立的參數。  
    來源欄位是建立的計算。  
    ![設定參數動作，如該影像前面的文字所述](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dynamic_zone_action.png)
7. 將「按類別的銷售」工作表拖曳到儀表板上。
8. 按一下「按類別的銷售」區域。在右上角按一下下拉式箭頭並選取用作篩選器。
9. 按一下「按子類別的銷售」區域，然後按一下「配置」索引標籤。
10. 勾選「使用值控制可見性」核取方塊。
11. 從下拉式清單中，選擇建立的參數以控制區域可見性。

**注意：**如果「使用值控制可見性」的選項不包含要使用的欄位，請確保該欄位是支援的欄位類型。

![勾選「使用值控制可見性」核取方塊，並選取名為「使用參數隱藏區域」的參數](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dynamic_zone_visibility.png)

現在，按一下「按類別的銷售」區域中的類別標記時，「按子類別的銷售」區域將顯示在儀表板中。

![按一下儀表板上的標記動畫，使用動態區域可見性顯示另一個圖表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dynamic_zone_demo.gif)

## 瞭解限制和邊緣案例

在[故事](https://help.tableau.com/current/pro/desktop/zh-tw/stories.htm)中使用工作表（協同工作以傳達訊息的視覺化序列）時，動態區域可見性不起作用。