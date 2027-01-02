---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 362178f9ff01f15425ac3470cd468f972b62d0e94dfde1e46f9b24360bc66307
title: Tableau Server SAML 服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3471720e0645d75517d326306c70f06dd18251f891a1ee07379ddf0d517aa9aa
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[跳转到主要内容](#main-content)

# Tableau Server SAML 服务

对于已启用特定于站点的 SAML 的 Tableau Server 安装，还将有一个在每个节点上运行的 SAML 服务实例，该实例是使用应用程序服务器配置的。在服务器上启用特定于站点的 SAML 后，将自动配置此服务。

- 在版本 2023.1.x 及更高版本中，只有启用站点 SAML 后，才会显示 Tableau Server 上的 SAML 服务。
- 在版本 2022.3.x 及更低版本中，除非启用了站点 SAML，否则 Tableau Server 上的 SAML 服务将显示为已停止。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在“状态”页面上看不到 SAML Service 进程的状态。请使用 TSM CLI 来查看状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> SAML Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

如果此过程进入失败状态，则在将用户请求路由到此节点上的应用程序服务器的情况下，用户将无法登录到 Tableau Server。与其他进程一样，当包含 SAML 服务的节点失败时，失败的进程应会在几秒内自动重新启动。