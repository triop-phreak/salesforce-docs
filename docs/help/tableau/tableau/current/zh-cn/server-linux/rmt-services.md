---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1991765dc94242734d20a5f884e7c6cf01153f401fa5fdf7d884a951988e13f0
title: Resource Monitoring Tool (RMT) 服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-services.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5583e2ec30916ad08d7a0a2f4534109729418eaab760444be46f95dbddf876
description: Understand the RMT Server and Agent services of the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Resource Monitoring Tool (RMT) 服务

Resource Monitoring Tool 有两个主要组件：Resource Monitoring Tool Master (RMT Server) 和 RMT 代理。

- RMT Master 是整理来自 Tableau Server 的数据并通过 Web 界面提供的地方。您还可以在此处配置 RMT、监控和分析 Tableau Server 的运行状况和性能。
- 代理在 Tableau Server 群集中的每个节点上运行，用于监视其性能和活动。

本主题介绍随 RMT 安装的服务。下表列出了 RMT Server 计算机上安装的服务，以及 RMT 代理计算机上安装的服务。

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT Server 服务 </strong></td></tr><tr><td><strong>名称</strong></td><td><strong>用途</strong></td><td><strong>日志文件位置</strong><p>Windows：<code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux：<code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>注意：</strong>有关日志文件的其他信息，请参见：<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 日志文件</a>。</p></td><td><strong>说明</strong></td></tr><tr><td>主机</td><td>在安装期间使用并确保其他进程正在运行。</td><td>Windows：<code>
host\YYYYMMDD.log	</code><p>Linux：<code>host/YYYMMDD.log</code></p></td><td>职责：<ul><li><p>Process watcher：确保其他进程正在运行。</p></li><li><p>Config File Watche：检测并响应配置文件的更改。</p></li></ul></td></tr><tr><td>后台程序</td><td>处理从代理发送的信息并维护 RMT 收集的 postgres 数据。还提供管理命令行实用程序。根据处理的信息生成事件和通知。</td><td>Windows：<code>background\YYYYMMDD-pts.log
</code><p>Linux：<code>background/YYYYMMDD-pts.log</code></p></td><td>职责：<ul><li><p>rmtadmin：为管理员提供命令行功能的命令行实用工具。</p></li><li><p>Agent Data Processing：处理来自各种代理的数据收集和处理</p></li><li><p>TS Status Polling：定期轮询 Tableau Server (TS) 状态，确保系统活跃且健康。</p></li><li><p>Incident Analysis：分析事件，例如错误、故障、达到不同度量的阈值。</p></li><li><p>Data Cleanup：负责清理旧数据。</p></li><li><p>Ad Hoc Graph Info Collection：按需收集数据以进行监控。</p></li><li><p>Notifications：管理发送警报和事件的通知。</p></li><li><p>Data Archiving（已禁用）：涉及归档旧数据以释放资源或满足合规性。此功能目前已禁用。</p></li></ul></td></tr><tr><td>Director</td><td>一种协调过程，其主要职责之一是查询 Tableau Server 的许可证状态，并设置系统范围的状态。</td><td>Windows：<code>director\YYYYMMDD-pts.log</code><p>Linux：<code>director/YYYYMMDD-pts.log</code></p></td><td>职责：<ul><li><p>Cluster Status：监视服务器群集的运行状况和状态并设置系统范围的状态。</p></li><li><p>Licensing：查询 Tableau Server 的许可证状态。</p></li><li><p>Graph Scraping：提取数据用于监控和报告。可能有权访问服务器数据库。</p></li><li><p>Database Upgrade：处理数据库架构或版本的更新</p></li><li><p>Daily Aggregate Processing：执行每日处理任务，例如为报告或分析汇总数据。</p></li></ul></td></tr><tr><td>Web</td><td>运行 Web 服务器。提供用户界面。注册代理以收集信息</td><td>Windows：<code>web\YYYYMMDD-pts.log</code><p>Linux：<code>web/YYYYMMDD-pts.log</code></p></td><td>职责：<ul><li><p>Agent Registration：管理在 Tableau Server 上监控或收集数据的代理的注册。</p></li><li><p>Config UI：提供用于配置各种系统设置和参数的用户界面。</p></li><li><p>Performance / Activity/Content UI：为用户提供 UI 以查看系统中的性能指标、活动日志和内容相关数据。</p></li></ul></td></tr><tr><td>PostgreSQL</td><td>本地数据存储库</td><td>Windows：<code>pgsql\*.log and *.csv</code><p>Linux：<code>pgsql/*.log and *.csv</code></p></td><td>&nbsp;</td></tr><tr><td>RabbitMQ</td><td>消息代理</td><td>Windows：<code>\master\logs\rabbitmq\*.log</code><p>Linux：<code>master/logs/*.log</code></p></td><td>&nbsp;</td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT 代理服务 </strong></td></tr><tr><td><strong>名称</strong></td><td><strong>用途</strong></td><td><strong>日志文件位置</strong><p>Windows：<code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux：<code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>注意：</strong>有关日志文件的其他信息，请参见：<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 日志文件</a>。</p></td><td><strong>说明</strong></td></tr><tr><td>主机</td><td>在安装期间使用并确保其他进程正在运行。</td><td>Windows：<code>
host\YYYYMMDD.log	</code><p>Linux：<code>host/YYYYMMDD.log</code></p></td><td>职责：<ul><li><p>Process watcher：确保其他进程正在运行。</p></li></ul><ul><li><p>Config File Watche：检测并响应配置文件的更改。</p></li></ul></td></tr><tr><td>后台程序</td><td>处理从代理发送的信息并维护 RMT 收集的 postgres 数据。还提供管理命令行实用程序。根据处理的信息生成事件和通知。</td><td>Windows：<code>background\YYYYMMDD-pts.log
</code><p>Linux：<code>background/YYYMMDD-pts.log</code></p></td><td>职责：<ul><li><p>rmtadmin：为管理员提供命令行功能的命令行实用工具。</p></li><li><p>Log watcher：处理 Tableau Server 从日志发送的信息。</p></li></ul></td></tr><tr><td>Web</td><td>运行 Web 服务器。<p>向 Master 进行代理注册以发布数据。</p></td><td>Windows：<code>web\YYYYMMDD-pts.log</code><p>Linux：<code>web/YYYMMDD-pts.log</code></p></td><td><p>&nbsp;</p></td></tr></tbody></table>