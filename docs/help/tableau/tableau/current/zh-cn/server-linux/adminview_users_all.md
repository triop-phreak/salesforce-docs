---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f4f89d2209d910f8aa298ed3df4e360086ef776ce3f62ffa6f40d2de0b51241
title: 所有用户的动作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83e163a9564a45a9619484dee4aaf36e82703a783c3fff780bc8da3fa15863a0
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[跳转到主要内容](#main-content)

# 所有用户的动作

“所有用户的动作”视图使您能深入了解您的 Tableau Server 安装的使用情况。可按动作和时间范围来筛选视图。服务器管理员可按站点进行筛选。“用户总数”计数显示执行了动作的用户的数量。此值不受任何筛选影响。“活动用户”计数显示执行了所选动作之一的活动用户的数量。

![折线图显示七天内用户在服务器上采取的操作。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_user_access.png)

多达三个单独的时间表组显示用户在指定时间范围内（默认值为过去 7 天）使用 Tableau Server 的情况。如果没有为特定组选择动作，则该组不显示。可能的组包括：

- 访问和交互 — 此图显示登录活动、视图访问和数据源使用。
- 发布和下载 — 此图显示流程、工作簿和数据源的发布及下载。
- 订阅 — 此图显示针对工作簿和视图发送的订阅电子邮件计数。它还显示流程运行的计数。

使用底部的图例来查看显示的动作的子集。单击单个操作以突出显示该操作所在行，或者按住 **Ctrl 并单击**多个操作以突出显示多个行。若要清除选择并显示所有选定操作，请在图例中单击任何操作。