---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d52463979593244d39fd3962bd2ece1d05c8ba7814751d99b72d0588d758bdbc
title: 数据提取后台任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75a859124e06535ff39a4a8faf2ff274f2fdd9c48088473586c861539775403a
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[跳转到主要内容](#main-content)

# 数据提取后台任务

“数据提取后台任务”视图显示服务器上运行的特定于数据提取的任务。

![时间序列图显示过去七天在服务器上运行的数据提取次数，而条形图则显示每日成功和失败的数据提取次数。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_extract.png)

## 了解此视图

为了更好地了解这个预先构建的管理视图，请注意以下各项：

- “此服务器上运行的数据”将列出在“时间表”所指定时段中运行的数据提取。
- 您可以单击“成功”或“错误”以根据状态筛选该表。
- 也可以单击特定任务以更新所选任务的“数据提取花费了多少时间”图形。
- “数据提取成功或失败的次数是多少”表将针对状态（成功或失败）更新，但成功或失败的数据提取的计数不会更改。

### 状态

任务的状态可以是成功或错误。

<table class="table--plain"><thead><tr class="Head-Header1"><th>图标</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/icon_adminview_error.png" alt="管理视图错误图标。"></td><td><b>错误</b>—服务器无法完成任务。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/icon_adminview_success.png" alt="管理视图成功图标。"></td><td><b>成功</b>—服务器已完成任务。</td></tr></tbody></table>

### 查看任务的详细信息

有关任务的详细信息，请将鼠标指针悬停在成功或错误图标上。

![有关数据提取状态的信息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_extract_details.png)