---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c91c521069fc99bdb9d79f868bf886d5f544ec0668bfdf8fce93e09f39a72290
title: 基于登录名的许可证使用情况
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76a4f39ad8fa2d96140eb85cd52610b5f7ab9115418c53c32dea7615e01bfedb
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[跳转到主要内容](#main-content)

# 基于登录名的许可证使用情况

**注意：**在 Tableau Server 上启用 基于登录名的许可证管理 之后，只有站点管理员和服务器管理员才能使用此视图。有关如何导航到管理视图的信息，请参见[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm) 。

“基于登录名的许可证使用情况”视图允许服务器管理员查看 Tableau Cloud 或 Tableau Server 基于登录名的许可证激活使用情况。“基于登录名的许可证使用情况”视图可帮助您高效地管理许可证，并确定是需要更多还是更少的许可证。该视图可以帮助您回答以下问题：

- 谁正在我的企业中使用 Tableau Desktop 或 Tableau Prep Builder 许可证？
- Creator 角色是否已共享或转移？
- 计算机上是否发生了任何不应该发生的激活活动？
- 正在使用的激活位于哪个主机上？
- 为用户分配了哪个角色？
- 正在哪个 Tableau 产品上使用许可证？
- 正在哪个 Tableau 版本上使用许可证？
- Creator 角色是否通过 Tableau Desktop 或 Tableau Prep Builder 激活？
- Creator 座席是否已激活？
- 有多少 Creator 席位正在使用中？
- 有多少 Creator 席位未使用？
- 上次使用 Creator 席位是什么时候？

![基于登录名的许可证管理使用情况报告的示例。](/tableau/current/zh-cn/server-linux/zh-cn/Img/lblm_usage_report.png)

除了使用“基于登录名的许可证使用情况”管理视图外，您还可以访问 Tableau Server 存储库的“workgroup”PostgreSQL 数据库中的基于登录名的许可证使用情况数据（[`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor)、[`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) 和 [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor)）。您必须[启用对 Tableau Server 存储库的访问](https://help.tableau.com/current/server/zh-cn/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)，然后才能访问此数据。

### 筛选器

在报告屏幕上，可以更改时间范围以显示上次使用座席的时间、筛选操作、筛选用户名以及按列进行排序。

- **时间窗口（以天为单位**）。输入查看 基于登录名的许可证管理 已激活客户端使用情况数据的天数。您可以查看过去 30 天的数据，最多可查看 183 天的数据。
- **(全部)**。将所有筛选器应用于视图。
- **已激活。**显示已使用 基于登录名的许可证管理 激活的 Creator 用户。
- **正在使用中**。显示已使用 基于登录名的许可证管理 激活的 Creator 用户，这些用户的座席正在使用中。
- **上次使用**。显示 基于登录名的许可证管理 客户端的上次使用时间。
- **未分配**。显示哪些 基于登录名的许可证管理 已激活 Creator 座席当前未分配。
- **用户名。**显示指定用户正在使用的 基于登录名的许可证管理 激活。

将光标悬停在筛选器卡上时，将会显示一个下拉图标。单击此图标以指定视图是应该包括与筛选器匹配的数据（默认），还是排除与筛选器匹配的数据：

![带有两个选项的下拉菜单：“包括值”和“排除值”。](/tableau/current/zh-cn/server-linux/zh-cn/Img/filter_include_exclude.png)

## **过去 <nn> 天内哪些 Creator 席位正在使用？**

仪表板的此区域显示三种类型的许可证（已激活、正在使用和未分配）的列表。如果将光标悬停在已激活、正在使用或未分配标记上，则会向您提供信息，其中包括 Tableau 副本的注册用户。单击列标题对列表进行排序。

## **最近 <nn> 天内未使用哪些 Creator 席位**

此仪表板区域显示了在指定时间期内没有使用的许可证的列表。时间线显示了上次使用日期。如果将光标悬停在上次使用标记上，则会向您提供信息，其中包括 Tableau 副本的注册用户。