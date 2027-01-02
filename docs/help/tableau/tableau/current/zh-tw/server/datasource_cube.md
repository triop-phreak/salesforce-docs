---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b3a88dbb280d6a7398a1353401ce98900f299a79170a93b7c03e0bb31193e7b
title: 多維資料集資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/zh-tw/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a33d06557f8ba9d9fc2bfefee70f150ac7b147f4bafe81910611a0c297e9addc
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[跳至主要內容](#main-content)

# 多維資料集資料來源

多維資料集（多維）資料來源的某些特徵使其在 Tableau 中獨一無二。

多維資料集資料來源不支援直通連線。這意味著在發佈多維資料集資料來源後，您不能使用該資料來源從 Tableau Server 建立連線。這還意味著您不能在 Tableau Server 中使用該資料來源建立工作簿。

透過將多維資料集資料來源發佈到 Tableau Server，您可以將該資料來源儲存在伺服器上。但是，要使用該資料來源，您必須將其下載到 Tableau Desktop 並本機使用它。要下載已發佈的資料來源，您需要：

- 資料來源的「下載/另存新檔」權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server/zh-tw/permissions.htm#permissioncapabilities)。
- 執行 Tableau Desktop 的電腦上安裝了正確的驅動程式並開啟了相應埠。

有關透過 Tableau Desktop 使用多維資料集資料來源的資訊，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。