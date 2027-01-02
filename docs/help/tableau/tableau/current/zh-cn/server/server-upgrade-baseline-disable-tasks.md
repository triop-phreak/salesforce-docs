---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd03cbee4915a46dbab5998868eb06e9bac1e5ac384727878e8b410c67cfaefe
title: 服务器升级 - 禁用计划任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c87b5e43c5ecfd3824e6abfa20d1a9699b764c8d3596234fcd43384526391fec
description: Disable scheduled tasks before upgrading Tableau Server.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 禁用计划任务

**重要信息：**我们强烈建议您在执行升级之前禁用计划任务。这包括对数据内容的所有更新，应在创建升级前备份之前完成。这可能涉及禁用在 Tableau Server 之外触发的作业，例如通过基于 REST API 的数据提取刷新或使用 tabcmd 启动的作业。

运行以下过程来禁用所有计划的数据提取刷新、流程和订阅。

1. 以 Tableau Server 管理员身份[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server/zh-cn/sign_in_server_admin.htm)。
2. 转到服务器范围的“计划”页面：
    
    - 在仅存在单个（默认）站点的 Tableau Server 上，单击左侧窗格中的“计划”。
    - 在具有多个站点的 Tableau Server 上，单击左侧窗格顶部下拉菜单中的“管理所有站点”，然后单击“计划”。
3. 在“计划”页面上，单击“全选”。
4. 在“操作”菜单上，选择“禁用”，然后在出现的提示中单击“禁用”。

继续执行：[单服务器升级 -- 运行安装程序](https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-singlenode-setup.htm)或 [多节点升级 -- 运行安装程序](https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-multinode-setup.htm)