---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab4a37ca336785f881c7c9439204fbd0f6c8df9b3aebc7307b7d8d2b201135d9
title: Kerberos
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a852e30114a2cd7b48ac1e0cc669eee35af3783a8f6fe7c0ada3fa5a14caa66d
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[跳转到主要内容](#main-content)

# Kerberos

Kerberos 是一种三向的身份验证协议，它依赖于使用名为“密钥分发中心”(KDC) 的受信任第三方网络服务来验证计算机的身份，以及通过交换_“票证”_在计算机之间提供安全的连接。这些票证在计算机或服务之间提供相互身份验证，并验证某计算机或服务是否有权访问另一计算机或服务。

Tableau Server 支持 Active Directory Kerberos 环境中的 Kerberos 身份验证（Tableau Server 用户的身份验证由 Kerberos 处理）。

**注意：** 

- Tableau Server 中的 Kerberos 支持是针对用户身份验证的。它并不处理与 Tableau Server 内容（例如工作簿）有关的内部权限和授权。
- 身份池是一种工具，旨在补充和支持您在组织中可能需要的其他用户预置和身份验证选项，它仅支持 OpenID Connect (OIDC) 身份验证。有关详细信息，请参见[使用身份池预置和验证用户](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)。

## Kerberos 的工作原理

当在 Active Directory (AD) 环境中将 Tableau Server 配置为使用 Kerberos 时，AD 域控制器还充当 Kerberos 密钥分发中心 (KDC)，并向域中的其他节点颁发票证授予票证。由 KDC 验证身份的用户在连接到 Tableau Server 时不必接受进一步的身份验证。

下面是身份验证工作流的图示。

![说明 Tableau Server 用户的身份验证过程的图表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/1ball.png" alt="一个蓝色圆圈，中间有一个白色数字 1。"></td><td>用户登录到其 Active Directory 域。</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="一个蓝色圆圈，中间有一个白色数字 2。"></td><td>Kerberos KDC 验证用户的身份并将“票证授予票证”(TGT) 发送到用户的计算机。</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/3ball.png" alt="一个蓝色圆圈，中间有一个白色数字 3。"></td><td>用户在 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Web 浏览器中连接到 Tableau Server。</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/4ball.png" alt="一个蓝色圆圈，中间有一个白色数字 4。"></td><td><p>Tableau Server 验证用户身份。</p></td></tr></tbody></table>

## 此部分中的其他文章