---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dafd945a4fda5ff16ced09962c50d89191a12081da08bde50478923489363fc
title: 非数据提取后台任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a344aba636836fd6bf4382d9e6e02585845d12ff0cd539e91cc729c05bd0be8
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[跳转到主要内容](#main-content)

# 非数据提取后台任务

“非数据提取后台任务”视图显示服务器运行的与数据提取刷新不相关的任务。例如，编辑的 OAuth 连接、订阅通知等。

![时间序列图显示过去 24 小时内已完成和中止的后台任务的总数，而综合表格则详细列出每个任务及其执行频率。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_nonextract.png)

一个表将列出在指定时间范围内运行的任务。单击“成功”或“错误”以根据状态筛选该表。在“此站点上任务成功或失败的次数”表中选择特定任务以更新所选任务的“此站点上运行的后台任务”图形。

任务的状态可以是成功或错误。有关任务的详细信息，请将鼠标指针悬停在成功或错误图标上。

<table class="table--plain"><thead><tr class="Head-Header1"><th>图标</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/icon_adminview_error.png" alt="管理视图错误图标。"></td><td><b>错误</b>—服务器无法完成任务。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/icon_adminview_success.png" alt="管理视图成功图标。"></td><td><b>成功</b>—服务器已完成任务。</td></tr></tbody></table>

您可以看到的任务相关详细信息包括任务的 ID、状态、优先级、创建时间、启动启动以及完成时间。您还可以查看其运行时：后台作业的总运行时间，其中包括作业加上后台作业开销（例如初始化和清理）的运行时间。您还可以查看作业正在哪个后台程序上运行。

## 此部分中的其他文章