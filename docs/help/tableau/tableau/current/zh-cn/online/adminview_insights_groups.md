---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97e338922dc7c6b29c3ad2c00f7222fb965440fe26beec825af0e02b201f5030
title: 组数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b9fd3c866f2f16a87d4b099200c8ae4fd0413602607387f8e0ae24963e72377
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[跳转到主要内容](#main-content)

# 组数据源

组数据源标识站点上用户的组成员身份。组和用户配对的每个独特组合都有一行数据。没有成员的组和不在组中的用户将作为一行数据包含在内，null 值表示为“NULL”。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：给定组中有哪些用户？

使用下列步骤创建显示组中用户的视图。

1. 连接到组数据源。
2. 从“数据”窗格中，将“Group Name”（组名称）拖到“行”功能区。
3. （可选）在视图中，选择您要探索的组，然后选择“只保留”。
4. 从“数据”窗格中，将“User Email”（用户电子邮件）拖到“行”功能区，并将其放在“组名称”字段的右侧。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将组与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“用户 LUID = 用户 LUID”上将组联接到 TS 用户

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了组数据源中包含的字段。每行数据对应着组和用户配对的唯一组合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>布尔值</td><td>是否启用“登录时授予许可证”</td></tr><tr><td>Group LUID</td><td>字符串</td><td>与用户关联的组的 LUID。主要用于引用 REST API 中的组。</td></tr><tr><td>Group Minimum Site Role</td><td>字符串</td><td>与组关联的最低站点角色。如果未启用“登录时授予许可证”，则为 null。</td></tr><tr><td>Group Name</td><td>字符串</td><td>组的名称</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字符串</td><td>与用户关联的站点的 LUID。主要用于在 REST API 中引用站点。</td></tr><tr><td>Site Name</td><td>字符串</td><td>与用户关联的站点的名称</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>字符串</td><td><p>与用户帐户关联的电子邮件地址</p></td></tr><tr><td>User LUID</td><td>字符串</td><td>用户的 LUID。主要用于在 REST API 中引用用户</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Count of Distinct Groups</td><td>数字</td><td>站点上组的不同计数</td></tr><tr><td>Count of Distinct Users</td><td>数字</td><td>站点上用户的不同计数</td></tr></tbody></table>