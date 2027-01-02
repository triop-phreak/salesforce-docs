---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c940979dbf174c0ddbc1fa348fe755c80b5b5b30d900de054950520e021f436d
title: 日期和時間
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3434282cffa868a79e34b4ece4239c47609993e9c21550c0639c166fb9060558
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 日期和時間

在 Tableau 中處理日期的方式取決於您使用的是關聯式資料來源還是多維資料集（多維）資料來源。本節將討論這些不同之處。

## 關聯式資料來源中的日期

對於關聯式資料來源，日期和時間是維度，分別以日期 ![日期值圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/symbol_date.png) 或日期時間 ![日期和時間值。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/symbol_datetime.png) 圖示識別。例如，此處顯示了 Excel 資料來源中的「訂單日期」和「出貨日期」維度。

![資料窗格，其中醒目提示訂單表下的兩個欄位：訂單日期和出貨日期。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dates_2.png)

將關係日期放在架中時，將自動修改欄位名稱以反映預設日期層級。Tableau 將預設日期層級定義為存在多個執行個體的層級。例如，如果日期欄位包含多年，則預設層級為年。但是，如果日期欄位只包含一年的資料，但包含多個月，則預設層級為月。

若不希望 Tableau 自動選取日期層級，而是偏好使用連續欄位，可以在資料窗格中右鍵按一下（Mac 上按住 Control 鍵並按一下）欄位，然後選取轉換為連續。然後該維度在 \[資料\] 窗格中變為綠色；現在當您在檢視中使用該維度時，它將是連續維度。透過在資料窗格中欄位的內容功能表中選取轉換為離散，可以輕鬆地進行還原。也可以在檢視中的欄位位於架上時，在其內容功能表中選取連續（右鍵按一下（Mac 上按住 Control 鍵並按一下）欄位）來將其轉換為連續欄位。架中的該欄位就會變為綠色，但 \[資料\] 窗格中的該欄位仍為離散欄位。

## 多維資料集（多維）資料來源中的日期

在 Tableau Desktop 中，只支援 Windows 中的多維資料集（多維）資料來源。

對於多維資料集資料來源，日期維度通常組織為包含年、季度和月等層級的階層。此外，某些多維資料來源已啟用時間智慧，這樣能夠以不同方式查看資料層級，例如按季度查看月份、查看週末等等。這些層級以階層屬性的形式呈現。階層和屬性在建立多維資料集時定義，無法在 Tableau 中修改。例如，此處顯示了 Oracle Essbase 資料來源中的年份維度。

![維度功能表，其中包含情境、市場、產品和年份選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dates_1.png)

將多維日期放在架中時，將會像處理任何其他維度那樣處理該欄位。例如，您可以進行向下和向上鑽取等。

## 此區段的其他文章