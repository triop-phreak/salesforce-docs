---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f928feea02a1c46983e0ba8a30866c29a11c904a4229b7abc5ed43a6f8f89295
title: 启用 Tableau Catalog
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/zh-cn/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 439eac4e8c3b2c7028e4b99b6606aa5e5903fb59b5529129727156e1af0cdc6f
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 启用 Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm) 发现 Tableau Cloud 站点或 Tableau Server 上的所有内容（包括工作簿、数据源、工作表、指标和流程）并对其进行索引。(Tableau Cloud 的旧指标功能已于 2024 年 2 月停用，并将在 Tableau Server 版本 2024.2 中停用。有关详细信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。) 索引用于收集有关内容的信息，或收集有关内容的架构和世系的元数据。然后，Catalog 通过元数据确定 Tableau Cloud 站点或 Tableau Server 上的内容使用的所有数据库、文件和表。

Catalog 随 Data Management 许可证一起提供。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)。

除了 Catalog 外，还可以分别通过 [Tableau 元数据 API](https://help.tableau.com/current/api/metadata_api/zh-cn/index.html) 和 Tableau REST API（使用[元数据方法](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_metadata.htm)）访问有关内容的元数据。

## Tableau Cloud 上的 Catalog

如果您的 Tableau Cloud 站点具有 Data Management，将会自动启用 Catalog。

如果您拥有 Tableau Cloud Standard 并升级到包含 Data Management 的版本，站点管理员必须启用一次 Catalog：

1. 使用管理员凭据登录到 Tableau Cloud。
2. 从左侧的导航窗格中，单击“设置”。
3. 在“常规”选项卡上的 Tableau Catalog 下，选中“打开 Tableau Catalog”复选框。

当您的 Tableau Cloud 站点拥有 Data Management 时，将为您的 Tableau Cloud 站点上存在的内容建立索引。为内容建立索引所需的时间取决于您拥有的内容量。在对内容进行初始索引之后，Catalog 将监视新发布的内容和其他资产更改，并继续在后台建立索引。

如果您的站点降级为 Standard，则 Catalog 将关闭。

## Catalog 疑难解答

使用 Catalog时，您或您的用户可能会遇到以下问题之一。

#### 超时限制和超过节点限制消息

为了确保必须返回大量结果的 Catalog 任务不会占用所有 系统资源，Catalog 会同时实施超时和节点限制。

- **超时限制**
    
    当 Catalog 中的任务达到超时限制时，您和您的用户将看到以下消息：
    
    “_显示部分结果，超过请求时间限制。请稍后重试。_”或 TIME\_LIMIT\_EXCEEDED
- **节点限制**
    
    当 Catalog 中的任务达到节点限制时，您和您的用户将看到以下消息：
    
    NODE\_LIMIT\_EXCEEDED