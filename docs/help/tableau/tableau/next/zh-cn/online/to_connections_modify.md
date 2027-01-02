---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c028acf5ed1e22c9d8443196963e4c8d10aa9e5956bb8606d5d54fc8f989ee0
title: 编辑 Tableau Cloud 上的连接
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/online/to_connections_modify.md
canonical_url: https://help.tableau.com/v0.0/online/zh-cn/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ba1195bbeb02b393a282f0f6e70b4c0d681007de110364aa7dc1c3398f5b2c5
description: Edit published data source connection information on Tableau Cloud.
---
[跳转到主要内容](#main-content)

# 编辑 Tableau Cloud 上的连接

管理员和数据源所有者可以管理已发布的数据源连接信息。连接信息描述数据源、其所有者及访问数据的方式。您可以在连接中嵌入数据库凭据，以允许用户直接访问数据或启用数据提取计划刷新。或者，您可以设置连接，以便提示用户登录。您还可以更改基于云的数据的服务器名称。

数据源所有者或站点管理员可以直接在站点上管理此信息。例如，您可以更新标记或更改数据源所有者，而不必重新发布数据源。

1. 在包含要修改的数据的站点上，打开“浏览”页面，然后进行筛选以显示“所有数据源”。
    
    ![浏览筛选到的数据源](/tableau/next/zh-cn/online/zh-cn/Img/connections1.png)
    
    如果有大量数据源，请使用筛选器缩小列表范围。
    
    ![筛选选项](/tableau/next/zh-cn/online/zh-cn/Img/connection_filter.png)
2. 选中要更新的数据源旁边的复选框，并在“动作”菜单上选择“编辑连接”。
    
    **注意：**若要编辑在线计划的数据提取刷新连接类型以使用 Tableau Cloud 而不是 Bridge，请参见[更改刷新的连接类型以使用 Tableau Cloud](https://help.tableau.com/v0.0/online/zh-cn/to_sync_signout_unlink.htm#use_cloud)。
3. 更新连接信息并单击“保存”。
    
    对于支持使用保存的凭据刷新数据的连接，请参见[使用保存的凭据刷新数据](https://help.tableau.com/v0.0/online/zh-cn/to_fresh_data_saved_credentials.htm)。
    
    **注意**：“测试连接”按钮不支持 Bridge 连接。作为使用此按钮测试连接的替代方法，请考虑改为运行手动刷新来测试连接。有关运行手动刷新的详细信息，请参见[手动启动刷新任务](https://help.tableau.com/v0.0/online/zh-cn/to_refresh_extract_manual.htm)。
4. 刷新“数据连接”页（按 F5 或 Ctrl+R）以使更改生效。