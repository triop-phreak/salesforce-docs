---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c65d44369dccb73e6899cae69b1209df2377edcb1d47ada74380cbf7908e51d
title: 使用動態軸標題
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e3790e6f7c1b8e109e4b96f934d33ff580294bdf3a5223a9169eb2a3c03d37e
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用動態軸標題

Tableau 的彈性可讓作者快速分析不同的資料集，並以不同的方式視覺化資料，以進行更深入的分析。但這種彈性隨之而來的是，作者有責任準確地傳達視覺效果中使用的資料。例如，傳達根據參數值而變更的度量單位至關重要。想像一下，您正在查看顯示 25 度預報的天氣視覺效果。在華氏溫度下，根據該預報，可能適合進行一次很棒的滑雪旅行。但在攝氏溫度下，根據該預報，可能需要去海灘旅行。

作為作者，您可以使用動態軸標題根據參數值或單一值欄位（例如，LOD 計算）更新軸標題。若使用[切換參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_swap.htm)，軸標題會更新，以符合正在使用的資料。

## 支援的欄位類型

要用作動態軸標題，欄位必須為：

- 單一值和 [FIXED LOD 計算](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_lod_fixed.htm)
- 參數
- 常數計算欄位
- 前 1 集合 (top 1 set)

## 設定動態軸標題

1. 從 Tableau 工作表中，將一個連續欄位拖到架上。
2. 按兩下軸以開啟編輯軸對話方塊。
3. 在軸標題區段下，從清單中選取要用於軸標題的欄位。
4. 關閉編輯軸對話方塊。

對於更複雜的使用案例，請首先按照[範例：使用參數切換度量](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_swap.htm)中的步驟操作。然後，按照下列步驟操作：

1. 按兩下 X 軸以開啟「編輯軸」對話方塊。
2. 在「軸標題」區段下，選取「參數」，然後選取「佔位符 2」選取器。
3. 關閉編輯軸對話方塊。
4. 使用佔位符 1 對 Y 軸重複這些步驟。

現在，當參數變更時，軸標題會更新以反映正在顯示的資料。

## 瞭解限制和邊緣案例

使用「顯示」變更視覺效果類型時，動態軸標題會被清除。此外，若使用副標題，則副標題會出現在動態軸標題之後，就像自訂標題一樣。只有一個連續的日期值軸被篩選到至少有兩個時間段的單一年時，才會填入自動副標題。在[故事](https://help.tableau.com/current/pro/desktop/zh-tw/stories.htm)中使用工作表（協同工作以傳達訊息的視覺化序列）時，動態軸標題功能不起作用。