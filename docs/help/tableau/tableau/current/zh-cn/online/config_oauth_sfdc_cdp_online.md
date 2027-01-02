---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65a26cdc921835b39d1f5ec6ed4932dff4d8e6c16606bade57e80380191b555d
title: 将 Tableau Cloud Web 制作连接到 Salesforce Data Cloud
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/zh-cn/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f34b20543d5153a27c74664cad0f7de16b3030e5c31b0350c862dd7016e0c48d
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[跳转到主要内容](#main-content)

# 将 Tableau Cloud Web 制作连接到 Salesforce Data Cloud

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

Salesforce Data Cloud 连接器于 2023 年 10 月在 Tableau Cloud 中发布。此连接器将 Tableau 无缝连接到 Data Cloud，并且适用于 Tableau Desktop、Tableau Cloud、Tableau Server 和 Tableau Prep。与旧版 CDP 连接器相比，Salesforce Data Cloud 连接器更易于连接，显示对象标签而不是 API 名称，并由加速查询提供支持。

**注意**：Data Cloud 以前称为 Customer Data Platform (CDP)。Customer Data Platform 连接器于 2023 年 10 月弃用，自 2024 年 6 月起在 Tableau Cloud 中不再可用于新连接，并且自 2024 年 10 月及以后将从 Tableau Cloud 中完全移除。必须使用 Salesforce Data Cloud 连接器重新创建使用 CDP 连接器的现有资产。

通过完成以下步骤，将 Tableau Cloud Web 制作连接到 Customer Data Platform。

1. 在“浏览”页面中，选择“新建” ，然后选择“工作簿”。或者选择“数据”菜单，然后选择“新建数据源” 。
2. 在“连接到数据”窗口中，选择“连接器”选项卡。
3. 选择“Salesforce Data Cloud”。
4. 出现提示时登录并允许访问。
5. 选择“数据空间”。数据空间表示 Data Cloud 中数据的逻辑隔离。在 Salesforce 6 月 23 日版发布之前，数据空间并不存在。
6. 使用“对象”按 Data Cloud 对象的类型进行筛选，或选择“所有对象”。