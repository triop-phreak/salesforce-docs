---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54486a6ef12e2523bab6e11f2687dcce3e9f3b8e63935bc2ccdebf6990b4a8a6
title: 站点可用性
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea80ab0140981a36078076c171fd0a64902b5097f7bc2281866d6a22c4a15cd7
description: Activate or suspend a Tableau Server site.
---
[跳转到主要内容](#main-content)

# 站点可用性

站点可能会由于导入失败或者服务器管理员选择挂起站点一段时间而变为挂起或锁定状态。

当站点挂起时，只有服务器管理员才能激活站点，使其再次可用。

**注意**：如果站点被锁定，并且您无法通过“服务器”界面访问“站点”页面，请使用 [tsm sites unlock](https://help.tableau.com/v0.0/server/zh-cn/cli_sites_tsm.htm#TSMUnlock) 命令将状态更改为活动。

## 激活或挂起站点

1. 在站点菜单中，单击“管理所有站点”，然后单击“站点”。
2. 选择站点，然后选择“动作”\>“激活”或“挂起”。
    
    ![Tableau 站点列表，其中的下拉菜单已打开，且已选择“激活...”操作。](/tableau/next/zh-cn/server/zh-cn/Img/sites_activate.png)