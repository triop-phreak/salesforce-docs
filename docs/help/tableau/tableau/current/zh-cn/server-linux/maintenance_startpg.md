---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f18d788c3ff323cd96280c3f315fe43f78e22b4c57792587df7d29ac33b67e7
title: 为所有用户设置默认开始页面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e4ef6e0819e8f9c1f1d235637b7ef77be5ce70646ccea690c617012b4bffd43
description: Set the default start page for all users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 为所有用户设置默认开始页面

在新部署中，当用户登录到 Tableau Server Web 制作环境时，将进入主页屏幕，该屏幕将显示一个基于角色的欢迎横幅。主页还显示最近的视图、收藏夹和网站最近查看的内容。作为服务器管理员，您可以在服务器和站点级别更改用户的默认登陆页面。例如，您可以显示所有工作簿，而在用户登录时，他们将看到其有权访问的工作簿。

### 为所有用户设置默认开始页面

1. 显示您希望作为用户在登录到站点时看到的默认页面的页面或筛选视图。
2. 在页面右上方区域选择您的个人资料图标。
3. 为以下用户设置开始页面：
    
    - 站点上的所有用户：单击“设为开始页面”和“针对此站点上的所有用户”。
    - 服务器上的所有用户：单击“设为开始页面”和“针对所有服务器用户”。
    
    ![用于设置所有服务器用户的开始页面的菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/maintenance_set_defaultpg.png)

## 用户设置的开始页面和分层结构

用户可以通过其个人资料图标设置自己的开始页面，并可以在其帐户设置中重置自己的开始页面（请参见[访问您的个人资料和帐户设置](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#useracct.htm)）。

如果用户设置自己的开始页面，则会覆盖服务器管理员设置的任何开始页面。下次用户登录时，他们将进入已设置的开始页面。如果服务器管理员为服务器和站点都设置了开始页面，则用户进入开始页面的顺序为：默认进入为自己设置的开始页面（如果有），然后是站点开始页面，接着是服务器开始页面。如果用户或管理员都没有设置开始页面，则用户将默认进入主页。