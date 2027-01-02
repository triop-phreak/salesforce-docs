---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a3971ef1f828c919bddc354409831b5122b70af8e6908bf641c6ba3d424d7c1
title: 列出和共享出站专用连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffd4f74b46a540ba4e1d24998d7789f3b33a2d6d7af421763c3d33c4c3b4fdfc
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 列出和共享出站专用连接

## 云管理员

作为云管理员，使用 Tableau Cloud Manager (TCM)“设置”中的“私人连接”选项卡查看所有专用连接：

- 登录 Tableau Cloud Manager (TCM)。
- 转到“设置”。
- 选择“私人连接”选项卡。

![云管理员的专用连接表](/tableau/current/zh-cn/online/zh-cn/Img/private_connect_cloud_admin_private_connection_table.png)

TCM 设置中的专用连接列表包括所有专用连接，无论状态或站点分配如何。

如果您看不到“私人连接”选项卡，请与您的 Tableau 客户经理联系，并确认您正在将 Tableau Cloud 与 Enterprise 或 Tableau+ 许可版本结合使用，并且您至少有一个私人连接端点加载项许可证。

## 站点管理员

作为站点管理员，使用站点“设置”中的“私人连接”选项卡查看可用的专用连接：

1. 登录到您的 Tableau Cloud 站点。
2. 转到“设置”。
3. 选择“私人连接”选项卡。

![站点管理员的专用连接表](/tableau/current/zh-cn/online/zh-cn/Img/private_connect_site_admin_private_connection_table.png)

如果您看不到“私人连接”选项卡，或者专用连接列表看起来不准确或不完整，请咨询您的云管理员。

## 与 Creator 共享专用连接

Creator 需要专用连接的“连接地址”才能连接到 AWS 托管的数据。云管理员和站点管理员从专用连接表中获取“连接地址”，并将其提供给 Creator 或支持他们的组。由于长度的原因，完整地址经常被截断，复制“连接地址”的最简单方法是使用“操作”菜单 (...)：

1. 在专用连接列表中查找专用连接。
2. 在“操作”菜单 (...) 中选择“复制连接地址”，将完整的“连接地址”复制到剪贴板。
3. 与 Creator 共享连接地址。
    
    **注意：**按原样共享连接地址。请勿在地址中添加 `https://` 或任何其他元素。

在工作簿和数据源连接对话框中，Creator 可以像输入任何其他服务器名称一样输入专用连接的“连接地址”。Creator 填写其他连接对话框字段（例如，端口、数据库名称或身份验证），其填写方式与常规非私有版本的连接相同。