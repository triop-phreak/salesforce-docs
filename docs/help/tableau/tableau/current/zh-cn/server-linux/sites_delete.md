---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ae8d751ef12b0b9eafe98551683ed43d5bc7aedca1c53c609cc29c9cfb62248
title: 添加或删除站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a70af41d7fa8db2b2d13b537e80c1a940d5be24a65a3ec5eb0e94a05dbb9da6a
description: Add or delete sites on Tableau Server.
---
[跳转到主要内容](#main-content)

# 添加或删除站点

Tableau Server 附带一个名为“默认”的站点。服务器管理员可以随着组织需求的变化添加或删除站点。

## 添加站点

1. 执行以下操作之一：
    
    - 如果是首次向服务器添加站点，请选择**“设置”**\>**“添加站点”**，然后单击**“添加站点”**。
        
        ![“添加站点”选项，其中包含在 Tableau Server 上托管多个站点的说明。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_add_ss.png)
    - 如果您之前添加过站点，请在站点菜单中单击**“管理所有站点”**，然后单击**“新建站点”**。
        
        ![用于添加新站点的 Tableau Cloud 选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_add_multi.png)
2. [编辑站点的设置](https://help.tableau.com/current/server-linux/zh-cn/sites_add.htm)，以便针对您的组织对其进行自定义。

## 删除站点

服务器管理员可以删除已添加到 Tableau Server 的站点。删除站点会同时删除发布到该站点的工作簿和数据源以及用户。如果用户属于其他站点，则不会将其删除。若要永久删除用户，请转到“服务器用户”页面。

**注意：** Default 站点无法删除。

1. 在站点菜单上，单击**“管理所有站点”**，然后单击**“站点”**。
2. 选中要移除的站点，然后在“操作”菜单上，单击“删除”。
3. 在出现的确认对话框中单击**“删除”**。