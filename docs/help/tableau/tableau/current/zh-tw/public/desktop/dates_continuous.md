---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57b22b50da05dda5c034be276f7ddc4c4a2c46073614c09a21b3136bc24520e8
title: 連續日期
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9311112fa3a1dca7a6bbe9408ef24b8a9ab45529fcea52c76db3ace8c48da9f4
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 連續日期

預設情況下，日期作為離散欄位進入檢視。日期部分（例如年或月）可以像任何其他離散欄位一樣使用，並在檢視中建立標籤。

但是，若您願意，可以將日期變更為連續日期。選取欄位內容功能表上的「連續」日期選項之一，以使用日期截斷（例如 2020 年 3 月或 25/03/2022），而不是日期部分。連續日期會在檢視中建立一個軸。

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>離散日期部分</td><td>連續日期截斷</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/date_level_date_part.png" alt="突出顯示以下日期選項：年、季、月、日等的下拉式功能表。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/date_level_date_value.png" alt="突出顯示以下日期值：年、季、月、週數、日等的下拉式功能表。"></td></tr></tbody></table>

## 變更預設值

要讓指定的日期欄位預設為連續，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 上，Control + 按一下）該欄位，並選取 \[轉換為連續\] 。在檢視中使用時，該欄位會變為綠色，並預設為連續日期。若要恢復為離散欄位，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 上，Control + 按一下）該欄位，然後選取 \[轉換為離散\] 。

## 另請參閱

有關使用連續或離散欄位之影響的更多資訊，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)。