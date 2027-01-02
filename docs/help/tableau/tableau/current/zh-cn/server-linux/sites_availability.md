---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 822325a273cf23a41c59ce2f7878dd4aa04e9ca2632e594c77f27d1610fc9297
title: 站点可用性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d59f2c8aa831d89d28048f1aa047db28438c259d12f0b5d66510daf1c49fe2b
description: Activate or suspend a Tableau Server site.
---
[跳转到主要内容](#main-content)

# 站点可用性

站点可能会由于导入失败或者服务器管理员选择挂起站点一段时间而变为挂起或锁定状态。

当站点挂起时，只有服务器管理员才能激活站点，使其再次可用。

**注意**：如果站点被锁定，并且您无法通过“服务器”界面访问“站点”页面，请使用 [tsm sites unlock](https://help.tableau.com/current/server-linux/zh-cn/cli_sites_tsm.htm#TSMUnlock) 命令将状态更改为活动。

## 激活或挂起站点

1. 在站点菜单中，单击“管理所有站点”，然后单击“站点”。
2. 选择站点，然后选择“动作”\>“激活”或“挂起”。
    
    ![Tableau 站点列表，其中的下拉菜单已打开，且已选择“激活...”操作。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_activate.png)