---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67d406292c93e80b5d62216d6e0aca9b25807d36c195c3223081cba88b501076
title: 自定义服务器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c10df7ca09e9e08cbc992ce1a5561673a02e12d36aba432fce922cd4dfacc84
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[跳转到主要内容](#main-content)

# 自定义服务器

您可以自定义 Tableau Server 网页以使其符合自己公司或组的个性化需要。可以执行以下自定义操作：

- 更改出现在浏览器选项卡、工具提示和消息中的服务器名称。
- 更改 Web 环境中显示的徽标。
    
    有关详细信息，请参见[tsm customize](https://help.tableau.com/current/server-linux/zh-cn/cli_customize.htm)。
- 设置用于 Web 环境的语言和用于视图的区域设置。请参见[Tableau Server 的语言和区域设置](https://help.tableau.com/current/server-linux/zh-cn/lang_intro.htm)。
- 在 Tableau Server 和连接到 Tableau Server 的客户端计算机上安装自定义字体。请参见[在 Tableau Server 中使用自定义字体](https://help.tableau.com/current/server-linux/zh-cn/customize_fonts.htm)。
- 向服务器登录页添加自定义注释。“登录”设置允许您添加文本。您可以选择添加 URL 以使文本成为链接。如果用户收到登录错误，也会显示此注释。
    
    自定义注释不会显示在 Tableau Mobile 上。如果 Tableau Server 配置有[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)，“登录自定义”注释会显示在所有登录选项下方的 Tableau Server 登陆页面上，以及您的初始池（已配置 TSM）用户输入用户名和密码的页面上。
    
    若要设置自定义注释，请登录到 Tableau Server 上的站点。在左侧导航窗格中，从下拉站点列表中选择“管理所有站点”。选择“设置”，并向“登录自定义项”中添加一条消息。
    
    有关详细信息，请参见[服务器设置（常规和自定义）](https://help.tableau.com/current/server-linux/zh-cn/maintenance_set.htm#SignInCustom)。
- 将自定义消息添加到主页上的欢迎横幅，供所有服务器用户查看。自定义消息最多可包含 240 个字符的文本和超链接以及一个分段符。管理员还可以禁用服务器的默认 Tableau 欢迎横幅。
    
    若要设置自定义欢迎横幅，请登录到 Tableau Server 上的站点。在左侧导航窗格中，从下拉站点列表中选择“管理所有站点”。选择“设置”，然后导航到“自定义”页面。

管理员和项目主管还可以在缩略图视图中添加项目图像。有关详细信息，请参见[添加项目图像](https://help.tableau.com/current/server-linux/zh-cn/custom_projectimage.htm)。

## 此部分中的其他文章