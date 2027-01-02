---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dca876cd3721934d61d1ac201b9a0431dcd3aee74c5845ec8005ce0a7cd8602
title: 为数据提取设置站点时区
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/zh-cn/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b6ac97b600e88818995bdca4abbb212cecad3bdf04f6fec68752c377cf9ee1a
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 更改时间设置

使用 Tableau Cloud 时，您可能要进行一些与时间相关的配置。

## 为数据提取设置站点时区

站点中基于数据提取的数据源的默认时区是协调世界时 (UTC)。站点管理员可以设置其他时区。

若要为数据提取设置站点时区，请执行以下操作：

1. 以管理员身份登录到 Tableau。
2. 在要配置的站点上，单击“`Settings`”。
3. 在“`Site Time Zone for Extracts`”部分，选择一个时区，然后单击“`Save`”。

在计算字段中，诸如 NOW() 或 TODAY() 等函数将查看时区。有关数据提取的详细信息，请参见 Tableau Desktop 帮助中的[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。

时区设置除了用于基于数据提取的数据源外，还会影响内部数据提取。例如，当 Tableau 连接到基于文件的数据源（如文本文件）时，则会自动在内部创建一个数据提取。同样，在 Tableau 使用内部数据提取集成来自不同来源的数据时也会发生这种情况。

时区设置还会影响相对日期筛选器标题的呈现方式。

**注意：**在浏览器中查看工作簿时，相对日期筛选器标题（例如“最近 7 天”）会使用您的本地时区显示。但是，导出的文件（“下载”>“图像”或“下载”> PDF）在 Tableau Cloud pod 上呈现，使用 pod 的时区。这可能会导致导出的筛选器标题与您的浏览器视图最多相差一天。这只会影响标题文本，并且您的基础数据将保持准确。若要在浏览器和导出的视图中保持一致的标题，请改用包含固定开始和结束日期的**“日期范围”**筛选器。

## 将您的计算机时钟与 UTC 同步

Tableau Cloud 站点中显示的时间戳采用站点部署到的 pod 的协调世界时 (UTC)。为确保您的计算机上的时间与您的站点使用的时间相匹配，您可以使用以下建议之一将计算机的系统时钟与 UTC 同步：

- 如果您的计算机部署在 Amazon Web Services (AWS) 上，您可以使用网络时间协议 (NTP) 源同步计算机的系统时钟，如 AWS 网站上的[使时间与 Amazon 时间同步服务保持一致](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/)博客文章中所述。
- 如果您的计算机部署在 AWS 之外，您可以使用美国国家标准与技术研究院 (NIST) 时间服务器之一同步计算机的系统时钟，如 NIST 网站上的[使用操作系统内置的工具通过 Internet 设置计算机时钟](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its)页面中所述。