---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8abedb799096ea7f9451237cc993d63f9e89168b033d83bb1bd3320372e3a7a1
title: 日期屬性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/date_properties.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/date_properties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5c2f6726872f65ba9eb554edd1e5f9b53f5d53fb76a828a69958fa91ef2bff1
description: Set date properties for a data source, including calendar, week start, and fiscal year start.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 資料來源的日期屬性

可以設定資料來源的日期屬性。為此，請在資料窗格中右鍵按一下（在 Mac 上按住 Control 按一下）資料來源，然後選取「日期屬性」。

## 日期屬性選項

### 預設行事曆

指定要使用的行事曆系統：標準西曆或 ISO-8601（以週為基準）。設定預設行事曆可決定預設如何在檢視中使用日期。請參閱[日期函式](https://help.tableau.com/current/public/desktop/zh-tw/functions_functions_date.htm)。

![日期屬性視窗，顯示設定日期的選項，例如預設行事曆類型、週開始日、會計年度開始月份和日期格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_properties.png)

### 週開始

指定哪一天被視為一週的第一天。可以透過包含 `start_of_week` 參數來覆寫某些日期函數的資料來源層級週開始。請參閱[日期函式](https://help.tableau.com/current/public/desktop/zh-tw/functions_functions_date.htm)。

此設定的初始值有時由資料來源決定。若資料來源未初始化週開始日，則 Tableau 會查閱系統的地區設定。哪一天被視為一週的第一天因區域而異。例如，週日是美國一個星期中的第一天，而週一是歐盟一個星期中的第一天。

此設定對於多維資料來源不可用，因為此資訊在多維資料集設計者建立日期時間維度時定義。

建立資料來源後，週開始值不會自動更新以與主機作業系統保持同步（例如，若在其他國家/地區使用已發佈資料來源）。日曆控制項反映工作簿地區設定而不是資料來源的 \[週開始\] 設定。

**附註**：例外情況是顯示週數的週截斷。此函數使用資料來源的週開始設定，以在行事曆中提供一致的週數值。

### 會計年度開始

指定哪個月份被視為會計年度的第一個月。此設定會套用於整個資料來源。

#### 特定日期欄位

若要指定特定欄位是使用標準行事曆（1 月 1 日 - 12 月 31 日）還是會計行事曆： 

1. 右鍵按一下資料窗格中的欄位
2. 選取預設屬性 > 會計年度開始

然後對於檢視中的任何日期欄位，您可以指定是使用標準日曆還是財政日曆。有關詳情，請參閱[會計日期](https://help.tableau.com/current/public/desktop/zh-tw/dates_fiscal.htm)。

### 日期格式

指定工具提示或標籤等位置的日期欄位的預設格式。若要覆寫預設日期格式，請右鍵按一下「資料」窗格中的欄位，並選取預設屬性 > 日期格式，然後設定格式。

## 週日排序

若 Tableau 依字母順序對一週中的天數名稱進行排序，請檢查工作簿地區設定。地區設定會告訴 Tableau 如何按正確的時間順序對一週中的天數進行排序。有關設定地區設定的資訊，請參閱[語言和地區設定](https://help.tableau.com/current/public/desktop/zh-tw/workbook_language.htm)。

如果支援的地區設定均不適合，您可以手動對週日進行排序。請參閱[在視覺效果中對資料進行排序](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_sorting_computed_howto.htm)。

## 支援的日期格式

在處理日期時，Tableau 將自動從資料來源中檢索日期格式。

有關支援的日期格式的清單，請參閱[自訂日期格式](https://help.tableau.com/current/public/desktop/zh-tw/dates_custom_date_formats.htm)中支援的日期格式符號的表格。