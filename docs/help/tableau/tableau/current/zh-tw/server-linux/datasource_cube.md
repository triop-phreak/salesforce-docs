---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b692c1c287bf9aaa30532e1e5c35f8c7d35f2c810e04c44d0efd6532e0a0397d
title: 多維資料集資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c9f0feec954b66aff24b5c4f8112d34cf0f9e102c1a188ff54540d4485670fb
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[跳至主要內容](#main-content)

# 多維資料集資料來源

多維資料集（多維）資料來源的某些特徵使其在 Tableau 中獨一無二。

多維資料集資料來源不支援直通連線。這意味著在發佈多維資料集資料來源後，您不能使用該資料來源從 Tableau Server 建立連線。這還意味著您不能在 Tableau Server 中使用該資料來源建立工作簿。

透過將多維資料集資料來源發佈到 Tableau Server，您可以將該資料來源儲存在伺服器上。但是，要使用該資料來源，您必須將其下載到 Tableau Desktop 並本機使用它。要下載已發佈的資料來源，您需要：

- 資料來源的「下載/另存新檔」權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#permissioncapabilities)。
- 執行 Tableau Desktop 的電腦上安裝了正確的驅動程式並開啟了相應埠。

有關透過 Tableau Desktop 使用多維資料集資料來源的資訊，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。