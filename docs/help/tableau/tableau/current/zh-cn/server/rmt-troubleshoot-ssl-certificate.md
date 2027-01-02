---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e421ce6f7e5d48afd3220a5bafbc30fbade165cf571145659d7e47a28f7b17ea
title: 排查 SSL 证书错误
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: faa8cab0d456fc2d5d5ca3508b7013498efeaf2dfaa02ac48a2968779d97ada9
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 排查 SSL 证书错误

尝试将自定义 SSL 证书指纹添加到 RMT Server 配置，并选择“**测试服务器配置**”时，您会看到以下错误：

_Certificate doesn't include accessible private key.（证书未包括可访问的私钥。）_

这是因为 Resource Monitoring Tool 无法访问私钥，原因是密钥不是纯文本可导出格式。若要解决此问题，请执行以下操作：

1. 使用 **Windows 证书管理器**确保您具有私钥。
2. 使用 certreq.exe 接收证书后，从保存证书的文件夹中运行以下命令：
    
    `certreq -accept <name of certificate file>`

这应该可以解决此问题，并允许您添加自定义 SSL 证书指纹以用于 Resource Monitoring Tool。

## 谁可以执行此操作

您需要是计算机上的管理员，并且需要是 Resource Monitoring Tool 管理员，才能排查 WMI 查询问题。