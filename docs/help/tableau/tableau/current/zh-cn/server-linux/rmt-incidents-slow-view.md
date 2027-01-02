---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ef73c377e072acdf43c683e5a27418ba4892e4f41dc26d596ffc4bc17bc6704
title: 慢速视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef1499c7171a76d42c7779141b1bd9e88cbd8d1d36eda8e47819a6123c6570f4
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 慢速视图事件

当任何视图请求加载花费的时间太长时，将会触发“_慢速视图_”事件。

默认情况下，如果任何视图请求的加载时间至少为 30 秒，则会触发慢速视图事件。

## 配置慢速视图事件阈值

若要为慢速视图事件设置阈值，请在**“管理”**菜单下选择 **“配置”**，然后转到“**事件**”选项卡。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>持续时间</b></td><td>必需</td><td>查询被视为缓慢的最短持续时间。值以秒为单位。</td></tr><tr><td><b>Tableau 用户</b></td><td>必需</td><td><p>此阈值可应用于发出视图请求的特定用户，或应用于所有用户。默认值为<b>“所有用户”</b>。 </p></td></tr><tr><td><b>内容</b></td><td>必需</td><td><p>内容包括工作簿和视图。此阈值可以应用于单个视图或所有视图。如果指定了工作簿，则阈值将应用于该工作簿中的所有视图。若要指定视图，请使用共享 URL。有关详细信息，请参见<a href="https://help.tableau.com/current/pro/desktop/zh-cn/embed_structure.htm">如何构建视图 URL</a>。<br>您还可以通过指定例外来排除某些视图或工作簿。</p><p>默认值为<b>“所有视图”</b>。</p></td></tr></tbody></table>

每个视图请求只会创建一个事件。Resource Monitoring Tool 将评估所有事件触发器，如果多个触发器匹配一个特定视图请求，则触发器按优先级和特殊性的顺序排列。最高等级的触发器用于创建事件。

例如，严重性为“严重”的触发器的排名高于“警告”严重性。