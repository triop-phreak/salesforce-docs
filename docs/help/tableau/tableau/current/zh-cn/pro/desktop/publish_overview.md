---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f28e87dab60946786661d78c1a7d1a06f9b625aab1d0993d15b303f54b3b881
title: 发布数据源和工作簿
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/publish_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/publish_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d5f4e70c2cba3c5a12d24a8bd3a9ae8cfeb7539054ed92a39c9f897fa4d574e
description: Overview of publishing data sources and workbooks to share your work.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 发布数据源和工作簿

假设您创建一个视图，该视图展示您所使用的数据中的一系列新问题，并且您想要将此分析与使用此数据的其他人共享。或者，您可能是团队的数据专员，负责构建经过批准供分析人员使用的数据模型，以及满足组织在安全性、合规性、性能等方面的要求。

您可以将您的工作发布到 Tableau Server 或 Tableau Cloud，以与您团队的其他成员共享您的工作。发布之后，您和您的团队可通过 Web 浏览器或 Tableau 移动应用访问内容。通过发布数据源，还可帮助您集中进行数据管理。

### 其他资源中

有关如何进行发布的步骤，请参见以下主题：

- [发布数据源](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources.htm)
- [用于发布工作簿的全面步骤](https://help.tableau.com/current/pro/desktop/zh-cn/publish_workbooks_howto.htm)
- [将工作簿上载到 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/upload.htm)

**注意：** 如果没有 Tableau Cloud 或 Server，您可以在 Tableau Public（一种免费云服务）上共享分析。顾名思义，发布到 Tableau Public 的视图可公开访问。有关详细信息，请参见[使用 Tableau Public 保存工作簿](https://help.tableau.com/current/public/desktop/zh-cn/publish_workbooks_tableaupublic.htm)。

## 为什么要发布

当您想要在您的组织内扩大数据分析的受众时，可以发布数据源和工作簿。通过进行发布，您可以开始执行以下操作：

- 与他人协作和共享
    
    允许组织中的用户查看、下载、订阅、共享、编辑和保存发布的视图以及与之交互，即使这些用户未使用 Tableau Desktop。将视图加入到博客文章或网站。
- 集中管理数据和数据库驱动程序
    
    创建和发布每个人都可以使用的数据模型。利用集中数据管理可共享 Tableau 数据的单一来源。连接到已发布数据的所有工作簿将反映其更新。
    
    此外，当您发布并连接到服务器上的数据时，连接到 Tableau Desktop 中数据的用户无需在自己的计算机上安装和维护数据库驱动程序。
- 支持移动性
    
    通过 Web 浏览器或 Tableau Mobile iOS 应用从其他计算机或位置访问数据。通过专用网络异地登录到组织的 Tableau Server。

## 可发布的内容

可以发布的内容类型包括：

- **数据源：** 您可以发布其他人构建新工作簿所能使用的数据源。数据源可以包含到您可以按计划刷新的数据库或数据提取的直接（或实时）连接。
    
    有关信息，请参见[发布的数据源的最佳做法](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources_about.htm)。
- **工作簿：** 工作簿包含您的视图、仪表板、故事以及数据连接。您可以包括本地资源，如背景图像和自定义地理编码，条件是它们位于服务器或其他 Tableau 用户无法访问的位置。

## 谁可以发布

若要发布到 Tableau Server 或 Tableau Cloud，服务器或站点管理员必须为您授予以下能力：

- 所发布到的站点上的“Creator”（以前的“发布者”）_站点角色_。
- 对于您在其中进行发布的项目，设置为“已允许”的“查看”和“保存”能力。

如果您使用 Tableau Desktop 并且不确定是否可发布到服务器，或者您在发布时遇到困难，请咨询 Tableau 管理员。如果您是管理员，请参见 Tableau Server 帮助（或 [Tableau Cloud 版本](https://help.tableau.com/current/server/zh-cn/permissions.htm)）中的[内容访问权限和所有权](https://help.tableau.com/current/online/zh-cn/permissions.htm)，以获取有关站点角色和权限的详细信息。

## 此部分中的其他文章