---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63dc9bdd4f6c760029f446bf46348ddaf9c378b1231513ace7046497cefecc35
title: HTTP 404 – 未找到文件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/zh-cn/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0dfa8a6e580921fe7bea48f40d677ad5191d99c00bec46e190ecc776f5e0a40
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[跳转到主要内容](#main-content)

# HTTP 404 – 未找到文件

如果您的程序代码引用不存在的 Tableau Server URL，就可能会收到此错误。例如，您的 Web 服务器可能会构造一个网页尝试检索时找不到的无效 URL。

此错误的另一个原因是，您未输入[向 Tableau Server 添加受信任的 IP 地址或主机名称](https://help.tableau.com/current/server/zh-cn/trusted_auth_trustIP.htm)中指定的受信任 Web 服务器。如果已输入受信任的 Web 服务器，请验证 IP 地址或主机名是否正确。