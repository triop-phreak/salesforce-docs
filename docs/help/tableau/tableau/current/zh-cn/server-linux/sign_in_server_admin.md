---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1238761549c7adaf45b377c651bc9718dcef00a499af33c41ceeb3f857105163
title: 登录到 Tableau Server 管理区域
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e6cc7ca5b23800dec0fc7f68ac6feedbd7a7a65e6c911130ba4adddee8eaf1d
description: Sign in to the Tableau Server admin area as a server administrator.
---
[跳转到主要内容](#main-content)

# 登录到 Tableau Server 管理区域

作为 Tableau Server 上的服务器管理员，您可以访问管理设置来配置站点、用户、项目以及执行其他内容相关任务。

如果要更改诸如处理器、缓存、身份验证、分布式部署及其他相关配置等服务器设置，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)。

如果运行 Tableau Desktop，并且想要登录到 Tableau Server 以发布或访问内容和数据源，请参见[在 Tableau Desktop 中登录 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm)。

下面介绍如何登录到 Tableau Server 管理页面：

1. 打开浏览器，并输入服务器 URL。URL 的一些示例如下所示：
    
    `http://localhost/`（如果在服务器计算机上直接工作）
    
    `http://MarketingServer/`（如果您知道服务器的名称）
    
    `http://10.0.0.2/`（如果您知道服务器的 IP 地址）
    
    如果服务器_未_使用端口 80，则需要在 URL 中包括端口号，如以下示例中所示：
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... 其中 `8000`、`8080` 或 `8888` 是您配置的端口。
    
    Tableau Server 显示以下页面之一，具体取决于是否已配置[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)：
    
    - 如果未配置身份池，系统将显示一个页面，您可在其中输入用户名和密码：
        
        ![“Tableau 登录”屏幕，其中包含用户名和密码字段。](/tableau/current/zh-cn/server-linux/zh-cn/Img/idpools_no_landing_page.png)
    
    - 配置身份池后，Tableau Server 登陆页面会显示主要（初始池（已配置 TSM））和次要（身份池）登录选项。
        
        ![Tableau 登录登陆页面为总承包商和顾问提供了单独的登录选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/idpools_landing_page.png)
2. 输入您在完成安装 Tableau Server 时创建的服务器管理员凭据。
    
    然后，您将进入“默认”站点的主页，可以创建用户、站点并管理内容。

## 重置服务器管理员账号和密码

如果您丢失了初始服务器管理员帐户的密码，请运行以下命令：

1. [tsm reset](https://help.tableau.com/current/server-linux/zh-cn/cli_reset_tsm.htm).
2. `tabcmd initialuser`。请参见[initialuser](https://help.tableau.com/current/server-linux/zh-cn/tabcmd_cmd.htm#initialu)。

## 此部分中的其他文章