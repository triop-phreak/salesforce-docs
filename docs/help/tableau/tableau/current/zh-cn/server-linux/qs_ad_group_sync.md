---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70af33100b4dd3ec65861af5fba1fb958ec37e394131dd3b421d30fe10444631
title: 按计划同步 Active Directory 组
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13a554b8bd26804b9211257d14f0ad319e592f178de636ef12fdfadc6e468e3f
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[跳转到主要内容](#main-content)

# 按计划同步 Active Directory 组

在 Tableau Server 中导入 Active Directory 组之后，您可以通过设置计划来确保这些组在 Tableau Server 中保持同步。您也可以随时按需同步服务器上的所有 Active Directory 组。同步用户时将应用组的最低站点角色设置。

**注意：**在用户和组同步的情况下，使用 LDAP 标识存储配置的 Tableau Server 与 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以无缝地与正确配置的 LDAP 目录解决方案配合使用。

从版本 2021.1.23、2021.2.21、2021.3.20、2021.4.15、2022.1.11、2022.3.3、2023.1 开始，您可以为计划的组同步在取消之前可以花费的时间设置最长时间限制。默认时间限制为 4 小时。有关详细信息，请参见[backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync)。

## 1 为同步设置最低站点角色

在站点中，单击“组”。选择一个组，然后单击“操作”\>“最低站点角色”。选择最低站点角色，然后单击“更改站点角色”。服务器和站点管理员可为组用户设置要在 Active Directory 同步过程中应用的最低站点角色。如果未设置最低站点角色，则会以“未许可”方式添加新用户。

![带有用于更改组站点角色的选项的下拉菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/qs_adsync_1.png)

同步可提升用户的站点角色，但绝不会使用户的站点角色降级。

## 2 设置计划

服务器管理员可在服务器的“设置”页面的“常规”选项卡上为所有 Active Directory 组启用同步。启用同步，选择频率设置，然后单击“保存”。

![带有定期设置 Active Directory 同步选项的表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/qs_adsync_2.png)

服务器上的所有 Active Directory 组将依据相同计划进行同步。

## 3 按需运行同步（可选）

在“设置”页面的“常规”选项卡上，单击“同步所有组”以立即同步 Tableau Server 上的所有 Active Directory 组。请随时单击此按钮以确保新用户和更改反映在服务器上的所有 Active Directory 组中。

![具有 Active Directory 同步设置选项的表单，包括同步所有组的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/qs_adsync_3.png)

单击“同步所有组”以同步服务器上计划外的所有 Active Directory 组。

## 4 查看同步任务的状态

服务器和站点管理员可在**“非数据提取后台任务”**管理视图中查看 Active Directory 同步作业的结果。在服务器上或站点中，单击“状态”。在“分析”下，单击“非数据提取后台任务”，并筛选“Active Directory 组同步排队”和“同步 Active Directory 组”任务。

![服务器状态窗口，显示服务器上正在运行的后台任务。](/tableau/current/zh-cn/server-linux/zh-cn/Img/groups_adsync_viewtasks.png)

**“Active Directory 组同步排队”**将要运行的**“同步 Active Directory 组”**任务排队。