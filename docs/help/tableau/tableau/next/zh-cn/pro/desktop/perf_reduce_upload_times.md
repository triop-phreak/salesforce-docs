---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3e6e30744e958affd67ea5019890cb11a2e347a2fdd236c9ecf14be50e62866
title: 缩短上载时间
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-cn/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac88893375118a3982a3275bcdb61f78d86dcfd5e1e9778499f414ff74ef5d1d
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 减少上载到 Tableau Server 的时间

您已创建了工作簿并分析了其性能记录，以确保为速度对其进行了优化。现在，您可以将工作簿发布到 Tableau Server。并非总是能够缩短上载到 Tableau Server 的时间，但应牢记一些注意事项。

### 避免发布打包工作簿

最好单独发布工作簿（.twb 文件）和数据源，而不是作为打包工作簿（.twbx 文件）同时发布它们。这可能不会使工作簿和数据源的初始上载速度比同时发布它们更快，但却可提高重新发布工作簿的速度（如果您不必同时重新发布数据源），并使数据源可供新工作簿联机使用。对于属于数据提取的数据源，还允许您安排自动刷新。

### 减小数据提取的大小

对于 Tableau 数据提取，可以通过减小数据提取的大小来提高上载速度。在创建数据提取时，应考虑：

- 从数据提取中删除未使用的字段。
- 使用取样和筛选减小数据提取的大小。
- 聚合可视维度的数据。

### 另请参见

[提取数据](https://help.tableau.com/v0.0/pro/desktop/zh-cn/extracting_data.htm)

[发布数据源](https://help.tableau.com/v0.0/pro/desktop/zh-cn/publish_datasources.htm)