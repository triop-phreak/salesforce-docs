---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e6d0e9a565b26f9644c730b806c6ac6a0c8e7220e80577b67db00abc1c17e6d
title: 允许用户保存修订历史记录
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 073565658baee3b65805bbca97db44956a93788004086a50dc630d71ed35a443
description: Allow users to save revision history and configure the number of revisions.
---
[跳转到主要内容](#main-content)

# 允许用户保存修订历史记录

修订历史记录使您的用户能够查看工作簿和数据源（内容资源）在一段时间内的变化情况。每次有人保存（发布）内容资源时，Tableau Server 会创建新版本，该版本将成为当前版本。它使上一个版本成为修订历史记录列表中的最近修订。修订历史记录使您能在知道有旧版本可用的情况下放心地体验其内容。

## 说明

- 此信息适用于 Tableau Server，供想要允许发布者使用修订的服务器管理员使用。
- 在 Tableau Cloud 上，工作簿和数据源修订历史记录会在所有站点上启用。用户可保存最多 10 条修订。
- 有关处理内容修订本身的信息，包括潜在问题，请参见 Tableau 帮助的“用户/分析人员”部分中的[处理内容修订](https://help.tableau.com/current/pro/desktop/zh-cn/qs_revision_history.htm "在新浏览器选项卡中打开链接的主题。")。

## 用户处理修订历史记录所需的权限

若要访问修订历史记录，用户必须具有“Creator”或“Explorer（可发布）”站点角色，另外还要具有下列权限，具体情况视内容类型而定：

- 项目：查看和保存
- 项目中的工作簿：查看、保存以及下载工作簿/另存为
- 项目中的流程：查看、发布以及下载流程/另存为
- 项目中的数据源：查看、保存和下载数据源

对于项目中的虚拟连接，您必须具有“Creator”站点角色以及“查看”和“覆盖”权限。（虚拟连接需要“数据管理”。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。)

## 启用修订历史记录并设置允许的修订数目

默认情况下修订历史记录在站点级别设置，并处于启用状态，并且每个内容资源的修订数目限制为 25。

1. 以服务器管理员身份登录到站点，然后单击“设置”。
2. 在“修订历史记录”下，选择“保存修订历史记录”，然后输入要为每个内容资源允许的最大修订数目。
3. 单击“保存”。

当您减小修订数目时，会保存最近的修订。例如，如果将限制设置为 15，则会保存 15 个最新版本的工作簿或数据源。

**注意**： 在服务器上运行后台清理过程之前，内容资源的修订历史记录列表可能不会显示对限制所做的更改。

## 清除所有修订

服务器管理员可以从站点删除已发布工作簿和数据源所有以前的修订。系统会始终保留每个已发布工作簿和数据源的最近版本。

1. 以服务器管理员身份登录到站点，然后单击“设置”。
2. 在“修订历史记录”下面，单击“清除修订历史记录”。
3. 单击“保存”。

## 预览和恢复工作簿的安全性

当用户针对工作簿修订选择“还原”或“预览”时，会在用户的浏览器和服务器之间交换用户密码。Tableau Server使用公钥/私钥加密来加密这些密码。若要确保这些公钥由 Tableau Server 提供，您必须将服务器配置为使用 SSL (HTTPS)。有关详细信息，请参见[SSL（安全套接字层）](https://help.tableau.com/current/server-linux/zh-cn/ssl.htm)。

## 另请参见

Tableau 帮助的“用户/分析人员”部分中的[潜在修订历史记录问题](https://help.tableau.com/current/pro/desktop/zh-cn/qs_revision_history.htm#more-notes)。