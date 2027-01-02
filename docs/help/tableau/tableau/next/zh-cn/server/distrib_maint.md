---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7215c2cf28cb2c8b5cad78e5d1331acef751b09b64388f63eccaab6f9c3de8f1
title: 维护分布式环境
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 647806b4345c3026249cb0225f8e6ced11799d94527a95b9756bd71972ddd578
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[跳转到主要内容](#main-content)

# 维护分布式环境

为分布式安装设置初始节点以及一个或多个其他节点后，您可以使用 TSM CLI 从初始节点中执行所有后续配置和更新，或者使用浏览器和 TSM Web 界面从任何计算机中执行。

安装其他节点时，系统会按计算机名称添加这些节点。如果节点的计算机名称发生变化，则需要移除并重新安装节点。有关移除节点的详细信息，请参见[移除节点](https://help.tableau.com/v0.0/server/zh-cn/distrib_worker_remove.htm)。

您可以在“TSM 状态”页面上监视 Tableau Server 群集的状态。有关详细信息，请参见[查看服务器进程状态](https://help.tableau.com/v0.0/server/zh-cn/service_viewstatus.htm)。

维护分布式环境可能需要执行的其他操作包括：

## 此部分中的其他文章