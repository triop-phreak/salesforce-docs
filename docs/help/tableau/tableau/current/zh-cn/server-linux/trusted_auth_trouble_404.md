---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 996cda2a49363b653fcfb02bc43bcd769c0ba1838cd828caadaa20a225930017
title: HTTP 404 – 未找到文件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2036a78824f17db9c37abbb6a11748aa09d59a97958f255f64427658caafe947
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[跳转到主要内容](#main-content)

# HTTP 404 – 未找到文件

如果您的程序代码引用不存在的 Tableau Server URL，就可能会收到此错误。例如，您的 Web 服务器可能会构造一个网页尝试检索时找不到的无效 URL。

此错误的另一个原因是，您未输入[向 Tableau Server 添加受信任的 IP 地址或主机名称](https://help.tableau.com/current/server-linux/zh-cn/trusted_auth_trustIP.htm)中指定的受信任 Web 服务器。如果已输入受信任的 Web 服务器，请验证 IP 地址或主机名是否正确。