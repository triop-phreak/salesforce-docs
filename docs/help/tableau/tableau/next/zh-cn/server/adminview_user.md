---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccffbd6b1d4f96f8b524797548dd1fb265d22a1e6f35763e1812c80107e6c012
title: 特定用户的动作
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c08cd679bb84107dc5c19e7af5eaed51896312c42811be701fd4a72d4e0468b5
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[跳转到主要内容](#main-content)

# 特定用户的动作

“特定用户的动作”视图使您能深入了解单独的用户在 Tableau Server 安装中的工作情况。可按用户名、动作和时间范围来筛选视图。多站点安装上的服务器管理员可按站点进行筛选。

![可视化项显示了用户在过去一周内的服务器动作，每种动作都有不同的线条，包括访问和交互、发布和下载以及订阅。](/tableau/next/zh-cn/server/zh-cn/Img/adminview_user_specific.png)

多达三个单独的时间表组显示所选用户在指定时间范围内（默认值为过去 7 天）使用 Tableau Server 的情况。如果没有为特定组选择动作，或者未执行任何动作，则该组不显示。可能的组包括：

- 访问和交互 — 此图显示登录活动、视图访问和数据源使用。这意味着选定用户与数据源的任何交互，包括由用户计划的数据提取刷新，或者用户访问与该数据源关联的工作簿。
- 发布和下载 — 此图显示流程、工作簿和数据源的发布及下载。
- 订阅 — 此图显示针对工作簿和视图发送的订阅电子邮件计数。它还显示流程运行的计数。

视图底部的条形图显示所选用户正在使用哪些项。

使用底部的图例来查看显示的动作的子集。单击单个操作以突出显示该操作所在行，或者按住 **Ctrl 并单击**多个操作以突出显示多个行。若要清除选择并显示所有选定操作，请在图例中单击任何操作。