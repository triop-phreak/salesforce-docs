---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 699e77da8ef71fd44a45dd2d05fb4b6dd7fa8f8163ecabd7cf42de697d9f6d9a
title: 處理 Null 值和其他特殊值
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_specialvalues.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_specialvalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c53fa6bee23b4c86c42fb637aca9ae38b2c77fe86e1ad664f8fbe3b59a924fa7
description: Handle null and other special values that Tableau cannot plot, using the special values indicator.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 處理 Null 值和其他特殊值

Tableau 中有些資料需要特殊處理。具體而言：

- Null 值
- 無法識別或不明確的地理位置
- 使用對數刻度時出現負值或零值
- 使用樹地圖時出現負值或零值

## 特殊值指示器

資料中包含任何這些特殊值時，Tableau 將無法在檢視中繪製它們。而是會在檢視的右下角顯示一個指示器。按一下該指示器可查看有關如何處理這些值的選項。

![「特殊值」對話方塊，其中包含編輯位置、篩選資料或在預設位置顯示資料的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datafields_specialvalues1.png)

如果不知道如何處理這些值，您可以選取保留特殊值指示器。通常應繼續顯示指示器，提示您存在檢視中未顯示的資料。但是，您也可以選擇隱藏它。隱藏不會變更資料，只是隱藏指示器。

### 顯示和隱藏指示器

若要隱藏指示器，請右鍵按一下（在 Mac 上，Control+按一下）它，並選取 隱藏指示器。或者，開啟「分析」功能表，並選取特殊值 > 隱藏。

若已隱藏特殊值指示器並想將其恢復，請開啟「分析」功能表，並選取特殊值 > 顯示。

## Null 數位和日期以及對數軸上的負值

null 值是空白欄位，表示缺少或未知的值。

將度量或連續日期拖到檢視上時，值會沿連續軸顯示。如果欄位中包含 null 值，或對數軸上存在零值或負值，則 Tableau 無法繪製這些值。有這類值存在時，Tableau 會在檢視的右下角顯示一個指示器，指出有未知值存在。按一下該指示器並從以下選項中進行選取：

- 篩選資料 — 使用篩選器從檢視中排除 null 值。篩選資料時，也會從檢視中使用的所有計算中排除這些 null 值。
- 在預設位置顯示資料 — 在軸上的預設位置顯示資料。null 值仍將包含在計算中。預設位置取決於資料類型。下表定義了預設值。
    
    | 資料類型 | 預設位置 |
    | --- | --- |
    | 數字 | 0 |
    | 日期 | 1899/12/31 |
    | 對數軸上的負值 | 1 |
    | 未知地理位置 | (0,0) |

### 移除 Null 值

- 若要篩選 null 尺寸或離散度量，請將膠囊拖曳至「篩選器」架上，然後取消選取**「Null」**。null 值將顯示在具有離散值的清單中，然後您可以將其刪除。
- 當度量包含 null 值時，這些值通常在檢視中繪製為零。要查看其他選項，包括如何完全隱藏這些 null 值，請參閱[設定 null 值格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_numbers.htm#Format_null_values)。

**附註：**請參閱[邏輯函數](https://help.tableau.com/current/public/desktop/zh-tw/functions_functions_logical.htm)，瞭解您可用於處理具有計算欄位 null 值的函數，例如 ISNULL() 和 IFNULL()。

## 未知地理位置

使用地圖和地理欄位時，未知或不明確的位置由檢視右下角的指示器標識。按一下該指示器並從以下選項中進行選取：

- 編輯位置 — 透過將資料映射到已知位置更正位置。
- 篩選資料 — 使用篩選器從檢視中排除未知位置。這些位置將不包含在計算中。
- 在預設位置顯示資料 — 在地圖上的預設位置 (0, 0) 顯示這些值。

## 樹圖中的零值和負值

使用樹圖時，任何 null 值或零值都顯示在檢視右下角的指示器中。按一下該指示器並從以下選項中進行選取：

- 篩選資料 — 使用篩選器從檢視中排除未知位置。這些位置將不包含在計算中。
- 使用絕對值 ― 使用絕對值來確定檢視中相應區域的大小。例如，值 5 和 -5 顯示為相同大小。