---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dab8f52adc09d08b9c0a7c4cc75a9cfd93a47d66c18e6b2daa1ee40b9258774
title: 维护分布式环境
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83504534c6e37aaa6244ff2a582aa737263cd4112eeb96681f4f875a7b1c5525
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[跳转到主要内容](#main-content)

# 维护分布式环境

为分布式安装设置初始节点以及一个或多个其他节点后，您可以使用 TSM CLI 从初始节点中执行所有后续配置和更新，或者使用浏览器和 TSM Web 界面从任何计算机中执行。

安装其他节点时，系统会按计算机名称添加这些节点。如果节点的计算机名称发生变化，则需要移除并重新安装节点。有关移除节点的详细信息，请参见[移除节点](https://help.tableau.com/current/server-linux/zh-cn/distrib_worker_remove.htm)。

您可以在“TSM 状态”页面上监视 Tableau Server 群集的状态。有关详细信息，请参见[查看服务器进程状态](https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm)。

维护分布式环境可能需要执行的其他操作包括：

## 此部分中的其他文章