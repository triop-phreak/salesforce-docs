---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41bdffed15d16393b7536e46dbbe9050587f3d490ed0c916a538335c37955686
title: 建立相對日期篩選器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0468e53015b810b3f5813d56e753baf391bf0d01137118cf4307c9b6dcf200a
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立相對日期篩選器

相對日期篩選器會進行動態更新，以顯示相對於開啟檢視的時間段，例如本週、年初至今或過去 10 天。相對日期篩選器便於建立始終顯示最新資料的檢視。

### 步驟 1：將日期欄位拖曳至「篩選器」架

將日期欄位從「資料 」窗格拖曳至「篩選器」架。在「篩選器欄位」對話方塊中，選取「相對日期」，然後選取「下一步」。

![篩選欄位對話方塊，其中包含按相對日期或日期範圍進行篩選的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates1.png)

### 步驟 2：選取時間單位

在「篩選器」 對話方塊中，選取「相對日期」，然後為篩選器選取時間單位。例如，若要僅顯示最近三週，請選取「週」。

![含篩選日期選項的對話方塊。可以按特定日期或相對日期進行篩選，例如本週、上週或下週。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates2.png)

### 步驟 3：定義日期時間段

使用「篩選器」對話方塊下半部分中的選項來指定要在檢視中包括的日期時間段。例如，若要顯示最近三週，請選取「最近」，然後輸入數字「3」。

![包含按相對日期進行篩選的選項的下拉式功能表，包括先前、即將到來或本週。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates3.png)

您選取的特定時間範圍顯示在「篩選器」對話方塊的右上方。

![視覺效果篩選為 2015 年 4 月 26 日至 2015 年 5 月 2 日的相對日期。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates4.png)

**附註：**「最近」日期時間段包括完整的目前時間單位，即使某些日期尚未發生。例如，若選取「最近一個月」，而目前日期為 1 月 7 日，Tableau 將顯示 1 月 1 日至 1 月 31 日的日期。

### 步驟 4：觀察檢視更新

現在，該檢視將更新為始終顯示您選擇的相對日期範圍。

![顯示整個訂單日期利潤趨勢的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates5.png)

建立完成後，您可以在檢視中以卡片形式顯示相對日期篩選器。請參閱[在檢視中顯示互動式篩選條件](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm#ShowFilter)。若要確認特定的日期範圍，使用者可以選取篩選器卡片上的功能表：

![視覺效果篩選為 2018 年 1 月 1 日至 2020 年 12 月 31 日的相對日期。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/qs_relative_dates6.png)