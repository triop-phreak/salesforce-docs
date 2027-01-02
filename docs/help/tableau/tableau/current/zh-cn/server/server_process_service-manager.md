---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a042b6b5d14a4fde0ac7c4b31fa72b4f7e31caeca130e9023e4a28a56ecae168
title: Tableau Server 服务管理器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9455abf303239037b7142ac796ad5014f74d90ca6c004d098c52f353d100d548
description: Understand the Tableau Server Service Manager process.
---
[跳转到主要内容](#main-content)

# Tableau Server 服务管理器

服务管理器管理 Tableau Server 业务流程的生命周期：

- 网关
- 存储库和群集控制器
- 文件存储
- 应用程序服务
- SAML 服务
- 后台程序
- Data Server
- VizQL Server
- 数据引擎
- 缓存服务器
- 搜索和浏览

安装过程中将在群集中的每个节点上自动配置此进程。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在“状态”页面上看不到 Service Manager 进程的状态。请使用 TSM CLI 来查看状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 进程生成的日志位于 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

服务管理器进程失败时会发生什么情况？该节点上的所有业务服务也将失败。根据节点上运行的服务，Tableau Server 可能会以降级状态运行。

如果计算机本身正常运行，则服务管理器将自动重新启动自身。如果服务管理器未在节点上启动，则可以尝试通过运行以下命令来手动启动服务：

`sc start tabsvc_0`