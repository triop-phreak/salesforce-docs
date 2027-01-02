---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecfe37d53ddd18fde0491e767e564249e760210043fa7143bfd7a745d819bcc3
title: 第三方 Cookie 错误
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5768b47e23baeb015e56301ca0f2054535b1125d372af7dfc04ec8bd83692839
description: Resolve third-party and first-party cookie restriction errors.
---
[跳转到主要内容](#main-content)

# Cookie 限制错误

用户登录到 Tableau Server 时，会话 Cookie 会存储到他们的本地浏览器中。Tableau Server 利用存储的 Cookie 来保留通过身份验证且可访问服务器的已登录用户。由于 Cookie 设置的域或子域与浏览器地址栏中的域或子域相同，因此该 Cookie 被认定为第一方 Cookie。如果用户浏览器配置为阻止第一方 Cookie，则它们将无法登录到 Tableau Server。

如果用户通过嵌入式视图或在配置了受信任的身份验证的环境中登录到 Tableau Server，则会发生同样的情况：系统会存储此 Cookie。但在这种情况下，浏览器会将此 Cookie 当做第三方 Cookie 来处理。这是由于 Cookie 设置的域与浏览器地址栏中显示的域不同。如果用户 Web 浏览器设置为阻止第三方 Cookie，则此 Cookie 将无法通过 Tableau Server 所需的身份验证。要避免出现这种情况，Web 浏览器必须配置为允许第三方 Cookie。