---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 161890a042a1ad6c790b3186318b99a22ba32895bac9151976db25bacfbad9ab
title: 最近用户的动作
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45bac04ffa54d27dd71414ded912416eccf0a57dabdad0978edcede7877b1acd
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[跳转到主要内容](#main-content)

# 最近用户的动作

“最近用户的动作”视图显示过去 24 小时哪些已登录用户在 Tableau Server 上处于活动状态。如果需要执行某种维护活动并且想要知道此活动将影响哪些用户，以及这些用户在 Tableau Server 上执行的操作，则此视图非常有用。

视图显示当前登录到 Tableau Server 的“活动”、“最近活动”和“空闲”用户。对于此视图，活动用户是指在最近 5 分钟执行了动作的用户，最近活动用户是指在 30 分钟内执行了动作的用户，空闲用户是指在超过 30 分钟以前执行了动作的用户。动作显示在视图的下半部分中。

![一个包含两个部分的表。第一部分包含用户列表、他们关联的站点名称以及他们上次活动的时间。第二部分显示用户操作随时间变化的散点图。](/tableau/next/zh-cn/server-linux/zh-cn/Img/adminview_recentuser.png)

选择一个用户以仅查看该用户最近执行的动作。将鼠标悬停在某个动作上可查看该动作的详细信息。

![工具提示显示用户上次执行的操作类型以及操作发生的时间。](/tableau/next/zh-cn/server-linux/zh-cn/Img/adminview_user_recent01.png)