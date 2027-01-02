---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a574f293a3f1510d59dcc5c9e339bcf30fab5137a6e66da3e4547dcab6ebed86
title: 使用 Tableau Resource Monitoring Tool 监视 Tableau Server 性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c9663cf6625723328aaba7b30eb242f5dd6ba7c807045584b0e94f50a3640c0
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用 Tableau Resource Monitoring Tool 监视 Tableau Server 性能

Tableau Resource Monitoring Tool 可以轻松检测和解决 Tableau Server 环境中的运行状况和性能问题。 Resource Monitoring Tool 的一个实例可以为管理员提供一个统一的界面来监视多个 Tableau Server。

Resource Monitoring Tool 由两部分组成：

- 代理，用于收集 Tableau Server 上交互的资源使用情况和性能记录。
- RMT Server，用于在 Web 界面上以图表的形式聚合并显示此性能数据。

Resource Monitoring Tool 可能无法为外部的 Tableau Server 进程提供信息：

- 外部存储库：进程状态不受监控且未包含在图表中
- 外部文件存储：进程状态不受监控，且不跟踪数据提取文件大小信息。数据提取失败和完成所需的时间仍然可用。
- 外部网关：进程状态不受监控且未包含在图表中。

## 预构建图表

RMT Server 的 Web 界面具有可用于识别性能瓶颈和问题的内置仪表板和图表。这些内置图表和指标可以在**“性能”**、**“活动”**和**“内容”**页面上找到。您还可以设置通知（称为**事件**）以根据您配置的阈值报告异常值或异常行为。

以下是 Resource Monitoring Tool 提供的可帮助监视 Tableau Server 的功能完整列表：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>能力</th><th>组件</th><th>可在 RMT Server 上的何处找到它</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm">配置事件/通知</a></td><td><ul><li>Tableau Server 节点和进程级别的硬件资源。</li><li>视图加载时间。</li><li>查询次数。</li><li>Tableau Server 节点停机事件。</li></ul></td><td><p><b>“管理”</b>-&gt;<b>“环境”</b>-&gt;<b>“编辑环境”</b>-&gt;<b>“事件”</b>或<b>“通知”</b>选项卡。</p><ul><li><p>使用<b>“事件”</b>选项卡配置事件阈值。</p></li><li>使用<b>“通知”</b>选项卡配置您希望接收通知的时间和方式。</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-performance-charts.htm">硬件资源</a></td><td><ul><li>CPU</li><li>内存</li><li>磁盘</li><li>网络</li></ul></td><td><p>如果想要大致查看，请转到<b>“性能”</b>-&gt;<b>“选择环境”</b>-&gt;<b>“环境”</b></p><p>如果想要更详细地查看，请转到<b>“性能”</b>-&gt;<b>“选择环境”</b>-&gt;<b>“服务器”</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-performance-charts.htm">Tableau Server 使用情况</a></td><td><ul><li>并发用户</li><li>跨服务器的聚合视图加载时间</li><li>后台任务<ul><li>失败任务的持续时间、状态和详细错误。</li><li>失败任务的日志片段。</li></ul></li><li>查询详细信息<ul><li>长时间运行或高开销的查询的持续时间、状态和查询文本。</li></ul></li><li>以下各项的日志信息：<ul><li>单独视图加载时间。</li><li>Vizql 会话信息。</li><li>视图加载期间事件的持续时间。</li><li>查询文本、加载时间和返回的行数</li><li>后台任务和运行时间。</li></ul></li></ul></td><td><p>大多数信息位于性能仪表板的<b>“环境”</b>选项卡上。</p><p><b>“性能”</b>-&gt;<b>“选择环境”</b>-&gt;<b>“环境”</b></p><p>若要查看查询详细信息，请转到<b>“活动”</b>-&gt;<b>“数据查询”</b>，并选择查询以获取更多详细信息。</p><p>若要查看日志信息，请转到<b>“活动”</b>，并从列表中进行选择以查看更多详细信息。</p></td></tr></tbody></table>

## 自定义图表

您还可以下载用于创建预构建图表的数据，并在 Tableau 中进一步浏览这些数据。有关详细信息，请参见[使用 Tableau 数据源文件浏览监视数据](https://help.tableau.com/current/server-linux/zh-cn/rmt-tds-files.htm)。

## 谁可以执行此操作

任何 Resource Monitoring Tool 用户都可以查看图表。

## 此部分中的其他文章