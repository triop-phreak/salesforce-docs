---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b02ab079d161a25978ba9dc71fcde733e7d9bb81cfca6da848d7160d4414930
title: 为数据提取设置站点时区
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57c8081165725107bb7b491b2f03fe2ce077887b5b0ef5dc10c0ecbdce0d111c
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 为数据提取设置站点时区

站点中基于数据提取的数据源的默认时区是协调世界时 (UTC)。服务器管理员可以设置其他时区。

若要为数据提取设置站点时区，请执行以下操作：

1. 以管理员身份登录到 Tableau。
2. 在要配置的站点上，单击“`Settings`”。
3. 在“`Site Time Zone for Extracts`”部分，选择一个时区，然后单击“`Save`”。

在计算字段中，诸如 NOW() 或 TODAY() 等函数将查看时区。有关数据提取的详细信息，请参见 Tableau Desktop 帮助中的[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。

时区设置除了用于基于数据提取的数据源外，还会影响内部数据提取。例如，当 Tableau 连接到基于文件的数据源（如文本文件）时，则会自动在内部创建一个数据提取。同样，在 Tableau 使用内部数据提取集成来自不同来源的数据时也会发生这种情况。

时区设置还会影响相对日期筛选器标题的呈现方式。

**注意：**在浏览器中查看工作簿时，相对日期筛选器标题（例如“最近 7 天”）会使用您的本地时区显示。但是，导出的文件（“下载”>“图像”或“下载”> PDF）在 Tableau Cloud pod 上呈现，使用 pod 的时区。这可能会导致导出的筛选器标题与您的浏览器视图最多相差一天。这只会影响标题文本，并且您的基础数据将保持准确。若要在浏览器和导出的视图中保持一致的标题，请改用包含固定开始和结束日期的**“日期范围”**筛选器。