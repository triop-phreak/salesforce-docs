---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bf40191ba793576dfa40c84a6a1c00cc3ee05f0dff8b7a1e7135cc6dbad6010
title: Tableau Server 客户端文件服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5d91531ea96e8578edc1852ab2b79964d9196b845c423f02403387cddb3430c
description: Understand the Tableau Server Client File Service (CFS).
---
[跳转到主要内容](#main-content)

# Tableau Server 客户端文件服务

客户端文件服务 (CFS) 存储并分发 TSM 所需的文件（例如，证书、自定义文件等）。由客户端文件服务管理的文件在跨部署分发之前将被重命名和混淆。此过程还会将 Tableau 服务所需的文件属性参数化。因此，文件不会映射到文件系统上的单一文件位置。请确保您拥有由 CFS 管理的所有文件的现成备份。

以下文件由 CFS 管理：

- SAML 证书文件
- SAML 密钥文件
- SAML IdP 元数据文件
- OpenID .static 文件
- Kerberos .keytab 文件
- LDAP Kerberos 密钥表文件
- LDAP Kerberos conf 文件
- 相互 SSL 证书文件
- 相互 SSL 吊销文件
- 自定义标头徽标文件
- 自定义登录徽标文件
- 自定义压缩徽标文件

CFS 不会管理或分发以下文件：

- 外部 SSL 文件。外部 SSL 的证书和密钥文件由协调服务存储和管理。您无需手动分发这些文件。
- LDAP 外部身份存储的 SSL 文件。您必须将 SSL 证书文件手动分发至群集中的每个节点。请参见[将加密通道配置为 LDAP 外部身份存储](https://help.tableau.com/current/server-linux/zh-cn/config_encrypt_ldap.htm)。

客户端文件服务功能很像文件存储对业务服务所需文件执行的功能。默认情况下，只会在 Tableau Server 安装的初始节点上安装 CFS。若要针对高可用性配置 CFS，我们建议您在部署协调服务的每个节点上配置 CFS 的实例。

在群集中，如果正在运行您唯一的 CFS 实例的节点发生故障，则 CFS 管理的任何文件将丢失，并且您将需要通过重新导入证书和自定义映像并进行任何相关配置更改来重新填充这些 CFS 文件。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在“状态”页面上看不到 Client File Service 进程的状态。请使用 TSM CLI 来查看状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Client File Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

CFS 进程失败时会发生什么情况？只要群集中仍有至少一个正常工作的 CFS 进程，就不会出现任何情况。控制器会将文件传输请求重定向到另一个正常工作的 CFS 进程。

只要计算机本身在其他方面是正常的，失败的客户端文件服务进程将自动重新启动。