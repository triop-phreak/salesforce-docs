---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2678d882695601e0ec6268689018b8400951bcd4c522da584aa5183501e7c494
title: 数据提取后台任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0afc67dc88f2d795f89174b2fb941f52b8440f0ffba985d659436a6c35499c4f
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[跳转到主要内容](#main-content)

# 数据提取后台任务

“数据提取后台任务”视图显示服务器上运行的特定于数据提取的任务。此视图显示过去 30 天内 Tableau Cloud 活动的快照。

![时间序列图显示过去七天在服务器上运行的数据提取次数，而条形图则显示每日成功和失败的数据提取次数。](/tableau/current/zh-cn/online/zh-cn/Img/adminview_extract.png)

## 了解此视图

为了更好地了解这个预先构建的管理视图，请注意以下各项：

- “此服务器上运行的数据”将列出在“时间表”所指定时段中运行的数据提取。
- 您可以单击“成功”或“错误”以根据状态筛选该表。
- 也可以单击特定任务以更新所选任务的“数据提取花费了多少时间”图形。
- “数据提取成功或失败的次数是多少”表将针对状态（成功或失败）更新，但成功或失败的数据提取的计数不会更改。

### 状态

任务的状态可以是成功或错误。

<table class="table--plain"><thead><tr class="Head-Header1"><th>图标</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/zh-cn/Img/icon_adminview_error.png" alt="管理视图错误图标。"></td><td><b>错误</b>—服务器无法完成任务。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/zh-cn/Img/icon_adminview_success.png" alt="管理视图成功图标。"></td><td><b>成功</b>—服务器已完成任务。</td></tr></tbody></table>

### 查看任务的详细信息

有关任务的详细信息，请将鼠标指针悬停在成功或错误图标上。

![有关数据提取状态的信息。](/tableau/current/zh-cn/online/zh-cn/Img/adminview_extract_details.png)

#### 任务详细信息中的错误

如果刷新任务达到其超时限制，您可能会在任务详细信息中看到以下错误之一：

- _The query time resource limit (7200 seconds) was exceeded.（已超出查询时间资源限制(7200 秒)。）_
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled.（com.tableau.nativeapi.dll.TableauCancelException: 操作已取消。）_
- _The query time resource limit (8100 seconds) was exceeded.（已超出查询时间资源限制(8100 秒)。）_

有关刷新任务的超时限制以及解决这些错误的建议的详细信息，请参见[数据提取刷新的时间限制](https://help.tableau.com/current/online/zh-cn/schedule_add.htm#timeout)。