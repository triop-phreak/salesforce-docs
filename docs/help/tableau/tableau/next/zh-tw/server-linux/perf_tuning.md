---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb2ba35c356b2545dfed9dd60b05fbff138b19a67af8a9a59f2618dff31375b8
title: 效能調整
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2126c140f07cdf51a4e1807f871e0163c3f8a9ecfd51227b4530db9137a5955c
description: Use collected performance data to identify ways to tune Tableau Server.
---
[跳至主要內容](#main-content)

# 效能調整

本節介紹如何使用您收集的效能資料來確定提高 Tableau Server 效能的方式。因為兩個伺服器環境不可能完全相同，所以我們無法提供用於調整伺服器效能的硬性快速規則。但是，您可以依據所收集的資料中的模式得出有關效能的結論。

舉例來說，是否存在定期峰值？您在管理檢視中注意到的任何模式是否與 監視工具中的類似模式相對應？透過觀察像這樣的模式，將能引導您完成測試和增量調整。

Tableau Server 的大多數效能調整都可歸結為這些常規方法：

- **[針對使用者流量進行優化](https://help.tableau.com/v0.0/server-linux/zh-tw/perf_optimize_user_traffic.htm)**：這將調整伺服器以快速回應使用者請求和顯示檢視。
- **[針對擷取進行優化](https://help.tableau.com/v0.0/server-linux/zh-tw/perf_optimize_extracts.htm)**：這將調整伺服器以針對發佈的資料來源重新整理擷取。如果組織有很多資料，並且資料需要盡可能保持最新，您可能需要針對擷取重新整理進行優化。
- **[對擷取查詢密集型環境進行最佳化](https://help.tableau.com/v0.0/server-linux/zh-tw/perf_tuning_long_queries_for_extracts.htm)：**這是專門用於優化將擷取用作資料來源的工作簿查詢效能的伺服器設定。

呈現檢視和重新整理擷取在伺服器上產生的負荷最大，所以應該針對您的組織最感興趣的工作進行優化。

最佳作法是將工作簿的效能最佳化。有關如何最佳化工作簿的詳情和資源，請參閱[最佳化工作簿效能](https://help.tableau.com/current/pro/desktop/zh-tw/performance_tips.htm)。

## 此區段的其他文章