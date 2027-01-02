---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14417359d269cc55e23053f8d71a406327e2ae6a56d9c5836400c091f754daa9
title: 关于 Tableau 发布预览
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/zh-cn/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cd93fbef742245b598c1b8fb9292c22b6e230ecb407d073c787647aa4cc735b
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[跳转到主要内容](#main-content)

# 关于 Tableau 发布预览

从 2025 年 4 月开始，[云管理员](https://help.tableau.com/current/online/zh-cn/cloud_manager_admin.htm)可以创建发布预览站点，以在将 Tableau Cloud 主要版本中的功能更改应用于生产环境之前对其进行评估。本主题概述了创建发布预览版站点有益的场景，例如用于集成测试、合规性和发布准备。它还提供了有关如何使用 Tableau Cloud Manager (TCM) 创建发布预览站点的详细说明。

**注意：**发布预览仅适用于 Tableau+ 客户。有关详细信息，请参见[关于 Tableau+ Bundle](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm)。

## 入门指南

发布预览站点允许管理员和授权用户在 Tableau Cloud 中进行生产升级之前评估新特性和功能更改。这些站点托管在专用的有限发布预览环境中，并与标准 Tableau Cloud 站点分开更新。您创建的每个预览站点都将计入作为 Tableau+ 版本的一部分授予您的 50 个站点。

考虑为以下场景创建发布预览版站点：

- **集成测试：**测试您独特的配置以及与即将发布的版本的集成。这有助于您为更改做好准备，并在将更改应用于生产站点之前进行任何必要的调整。
- **合规：**确保组织的分析实践和程序符合监管标准和内部政策，例如 GxP 和 SOX。
- **发布准备：**了解新增功能及其工作方式，以便为最终用户制定沟通、培训和采用计划。

## 发布沟通

发布预览站点的云和站点管理员将在发布前两周和更新完成后在预览站点内收到产品内通知。通知包括暂定发布时间表和 Tableau Cloud 帮助文档链接。

发布预览站点的发布部署与标准 Tableau 发布过程是分开的。发布预览站点将至少比标准 Tableau Cloud 站点提前两周更新主要版本。有关 Tableau Cloud 维护通信和发布节奏的详细信息，请参见[Tableau Cloud 系统维护](https://help.tableau.com/current/online/zh-cn/to_maintenance_schedule.htm)。

## 创建发布预览站点

与租户中的其他站点类似，云管理员可以通过 Tableau Cloud Manager (TCM) 创建发布预览站点。若要创建发布预览站点，请按以下步骤操作：

1. 以云管理员身份登录到 Tableau Cloud Manager。
2. 在“站点”页面上，选择“新建站点”。
3. 在“新建站点”对话框中，转到“站点位置”，然后从下拉菜单中选择一个带有“发布预览”前缀的位置。例如，`Release Preview - US West - Oregon`。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/release_preview_site_location.png)
4. 填写对话框中的其余字段，然后选择“创建”。

有关在 TCM 中管理站点的详细信息，请参见[添加、重命名、删除或激活站点](https://help.tableau.com/current/online/zh-cn/cloud_manager_sites.htm)。

## 使用 Tableau Release Navigator 探索功能更改

您可以使用 Tableau Release Navigator 仪表板来浏览部署到发布预览站点的更改。在将更改应用于生产环境之前，所包含的功能在仪表板中可见。

![](/tableau/current/zh-cn/online/zh-cn/Img/release_preview_navigator.png)

若要查看发布预览网站中包含的功能，请按照下列步骤作：

1. 转到[Tableau Cloud 发行说明](https://help.tableau.com/current/online/zh-cn/whatsnew_online.htm)，并向下滚动到“Tableau 版本导览”仪表板。请记住，嵌入的表看起来可能会有所不同，具体取决于浏览器的缩放级别。为了获得更好的查看体验，您可以在 [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash) 上查看完整的仪表板。
2. 在每个项描述的开头查找“\[发布预览\]”，查看预览站点上的可用功能。发布预览更新位于仪表板的顶部。
3. 若要访问特定于功能的文档，请选择功能或将鼠标悬停在功能上。将出现一个工具提示，其中包含指向 Tableau Cloud 帮助主题的链接。
    
    **注意：**发布预览链接使用临时 URL，例如 `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`。这些主题描述即将推出的功能，可能会发生变化。有关生产升级后的最终功能详细信息，请参见最新版本的 Tableau 帮助。例如：`https://help.tableau.com/**current**/online/en-us/<feature_name>`。