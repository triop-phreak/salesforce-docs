---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be22e51f6b07cb84d87eadba21ac11af4be515e4b962f7965bfe3cadec3a6f3f
title: 登录到 Tableau 服务管理器 Web UI
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/zh-cn/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cb04792a5599bba3666ba7d2189804309a75dd685a74d1f8d8c8b4062b74bf7
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[跳转到主要内容](#main-content)

# 登录到 Tableau 服务管理器 Web UI

本主题介绍如何登录到 Tableau 服务管理器 (TSM) Web UI。TSM 网页用于配置 Tableau Server 设置，例如用户身份验证、服务器进程、缓存以及其他服务器相关设置。您也可以通过命令行 shell 配置 TSM。请参见[tsm 命令行参考](https://help.tableau.com/current/server/zh-cn/tsm.htm)。

> [!IMPORTANT]
> 
> **重要信息：**登录到 TSM 与登录到 Tableau Server _不同_。TSM 用于配置服务器，并且需要一个在运行 TSM 的计算机上具有管理权限的帐户。根据企业的组织方式，TSM 管理员可以是没有 Tableau Server 帐户的用户。Tableau Server 管理员可以访问用于创建和编辑站点、用户、产品和其他内容相关任务的管理页面。有关以 Tableau Server 管理员身份登录 Tableau Server 的信息，请参见[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server/zh-cn/sign_in_server_admin.htm)。

如果运行 Tableau Desktop，并且想要登录到 Tableau Server 以发布或访问内容和数据源，请参见[在 Desktop 中登录 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm)。

## 要求

- 用于登录 TSM 的帐户必须具有在安装了 Tableau Server 的本地计算机上进行更改的授权。
    
    默认情况下，用于登录 TSM 的帐户必须是安装了 Tableau Server 的 Windows 计算机上的“管理员”组的成员。或者，您可以为 TSM 管理指定 Windows 组。请参见[配置自定义 TSM 管理组](https://help.tableau.com/current/server/zh-cn/security_tsm_admin_group.htm)。
- 如果运行 Tableau Server 的分布式部署，则输入运行初始节点的计算机的主机名或 IP 地址。如上文所指定，您输入的凭据必须具有运行初始节点的计算机的管理访问权限。
- 在服务器 URL 中指定 HTTPS 协议。Tableau Server 将在安装过程中安装自签名证书。因此，必须将协议指定为 `https`。有关 TSM 连接的自签名证书和证书信任的详细信息，请参见[连接 TSM 客户端](https://help.tableau.com/current/server/zh-cn/tsm_overview.htm#Connecti)。
- 在 URL 中指定 TSM Web UI 的端口 (`8850`)。
- 如果正在运行本地防火墙，请打开端口 8850。
- 您必须指定运行 TSM 的计算机的主机名或 IP 地址。如果在 Tableau Server 前面设置了负载平衡或代理解决方案，请不要指定负载平衡器或代理地址。
- 作为最佳安全做法，请勿公开 TSM 端口（默认情况下为 `8850`）到互联网。

## 登录到 TSM Web UI

1. 打开浏览器并输入 Tableau Server URL，并附加专用的 TSM Web UI 端口。
    
    URL 的一些示例如下所示：
    
    `https://localhost:8850/`（如果在服务器计算机上直接工作）
    
    `https://MarketingServer:8850/`（如果您知道服务器的名称）
    
    `https://10.0.0.2:8850/`（如果您知道服务器的 IP 地址）
2. 在出现的登录页面中，输入您的管理员用户名和密码。
    
    **注意**：Tableau Server 会在安装过程中创建和配置自签名证书。此证书用于对到 TSM Web UI 的流量进行加密。由于它是自签名证书，因此您的浏览器默认情况下将不会信任它。如果从远程计算机（即不在 Tableau Server 群集中的计算机）登录到 TSM Web UI，则浏览器将在允许您连接之前显示一条警告，指出证书的可信度。
    
    ![Tableau 服务管理器的登录页面。需要具有本地管理权限的帐户](/tableau/current/zh-cn/server/zh-cn/Img/login-tsm-gui.png)