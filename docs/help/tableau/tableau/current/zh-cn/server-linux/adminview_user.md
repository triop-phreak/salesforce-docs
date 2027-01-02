---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9c07a2489fa57e20c896491a124f6e17c467619773ad7fe5811d16387414f42
title: 特定用户的动作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: beba3e472eab9780605f7c8cbac7f8f3b50518ac21b51462f2c9ee621092e2ce
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[跳转到主要内容](#main-content)

# 特定用户的动作

“特定用户的动作”视图使您能深入了解单独的用户在 Tableau Server 安装中的工作情况。可按用户名、动作和时间范围来筛选视图。多站点安装上的服务器管理员可按站点进行筛选。

![可视化项显示了用户在过去一周内的服务器动作，每种动作都有不同的线条，包括访问和交互、发布和下载以及订阅。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_user_specific.png)

多达三个单独的时间表组显示所选用户在指定时间范围内（默认值为过去 7 天）使用 Tableau Server 的情况。如果没有为特定组选择动作，或者未执行任何动作，则该组不显示。可能的组包括：

- 访问和交互 — 此图显示登录活动、视图访问和数据源使用。这意味着选定用户与数据源的任何交互，包括由用户计划的数据提取刷新，或者用户访问与该数据源关联的工作簿。
- 发布和下载 — 此图显示流程、工作簿和数据源的发布及下载。
- 订阅 — 此图显示针对工作簿和视图发送的订阅电子邮件计数。它还显示流程运行的计数。

视图底部的条形图显示所选用户正在使用哪些项。

使用底部的图例来查看显示的动作的子集。单击单个操作以突出显示该操作所在行，或者按住 **Ctrl 并单击**多个操作以突出显示多个行。若要清除选择并显示所有选定操作，请在图例中单击任何操作。