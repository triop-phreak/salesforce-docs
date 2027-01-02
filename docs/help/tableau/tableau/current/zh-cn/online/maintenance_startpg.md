---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19b93208c4ce44ffe2afdd38df8d6a18de332e4893e7dc63de56b43001b0d60d
title: 为所有用户设置默认开始页面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/online/zh-cn/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8154305bac8d6c39d9952b36de5db390a4d324202f9878623bce9f4e170e75d4
description: Set the default start page for all users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 为所有用户设置默认开始页面

在新站点中，当用户登录到 Tableau Cloud Web 制作环境时，将进入主页屏幕，该屏幕将显示一个基于角色的欢迎横幅。主页还显示最近的视图、收藏夹和网站最近查看的内容。作为管理员，您可以在站点级别更改用户的默认登陆页面。例如，您可以显示所有工作簿，而在用户登录时，他们将看到其有权访问的工作簿。

### 为所有用户设置默认开始页面

1. 显示您希望作为用户在登录到站点时看到的默认页面的页面或筛选视图。
2. 在页面右上方区域选择您的个人资料图标。
3. 若要为站点上的所有用户设置开始页面，请单击“设为开始页面”和“针对此站点上的用户”。

## 用户设置的开始页面和分层结构

用户可以通过其个人资料图标设置自己的开始页面，并可以在其帐户设置中重置自己的开始页面（请参见[访问您的个人资料和帐户设置](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#useracct.htm)）。

如果用户设置了自己的开始页面，则会覆盖该站点的任何开始页面。下次用户登录 Tableau Cloud 时，他们将进入已设置的开始页面。如果用户或管理员都没有设置开始页面，则用户将默认进入主页。