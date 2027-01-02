---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c32e6ed41b14a5138e1eb653ee23cd55755cf0c032a0b6e36fa979ccf842e084
title: 縮短上載時間
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f0e48399fc0fe7d34de452d7165f2f1a1dfcb1233b3e86655112e2f26754cd2
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 減少上載到 Tableau Server 的時間

您已建立了工作簿並分析了其效能記錄，以確保為速度對其進行了優化。現在，您可以將工作簿發佈到 Tableau Server。並非總是能夠縮短上載到 Tableau Server 的時間，但應牢記一些注意事項。

### 避免發佈已封裝工作簿

最好單獨發佈工作簿（.twb 檔）和資料來源，而不是作為已封裝工作簿（.twbx 檔）同時發佈它們。這可能不會使工作簿和資料來源的初始上載速度比同時發佈它們更快，但卻可提高重新發佈工作簿的速度（如果您不必同時重新發佈資料來源），並使資料來源可供新工作簿連線使用。對於屬於擷取的資料來源，還允許您安排自動重新整理。

### 減小擷取的大小

對於 Tableau 資料擷取，可以透過減小擷取的大小來提高上載速度。在建立擷取時，應考慮：

- 從擷取中刪除未使用的欄位。
- 使用取樣和篩選減小擷取的大小。
- 彙總可視維度的資料。

### 另請參閱

[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)

[發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)