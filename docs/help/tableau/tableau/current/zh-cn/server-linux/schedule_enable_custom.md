---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f510d37898c37e47d01b30d851930931358c69f541cb53c7bd4594c242711cd2
title: 启用自定义订阅计划
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bffb76a0b548981913addd4ced1993e8f2f014a7c2b2281c7065f269800c24b
description: Enable custom subscription schedules per site on Tableau Server.
---
[跳转到主要内容](#main-content)

# 启用自定义订阅计划

自定义订阅计划允许用户按他们定义的计划接收电子邮件，而不是使用服务器管理员定义的固定计划。自定义订阅计划自 2017 年 3 月起已向 Tableau Cloud 用户提供，现在可在 Tableau Server 版本 2018.2 中按站点启用。启用自定义订阅计划是您进行此更改的任何站点上的一项永久性更改。您未启用自定义计划的任何站点仍然采用服务器管理员定义的固定计划。

## 启用自定义计划

您必须先在 Tableau Server 上启用自定义计划，接着在该服务器的一个或多个站点上启用自定义计划，然后才能在一个或多个站点上启用自定义计划。若要了解有关在 Tableau Server 上启用订阅的详细信息，请参见[设置订阅站点](https://help.tableau.com/current/server-linux/zh-cn/subscribe.htm)。

**步骤 1：在 Tableau Server 上启用自定义计划**

从具有 Tableau 管理员权限的命令提示符中，运行以下命令：

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

此操作将重新启动 Tableau Server。

**步骤 2：在站点上启用自定义计划**

1. 使用 Web 浏览器以服务器管理员身份登录到 Tableau Server：
    
    ```
    https://<hostname>/#/login
    ```
2. 浏览到站点的“**站点设置**”页面，然后启用自定义计划：
    
    1. 单击“**所有站点**”，然后从下拉列表中选择一个站点。
    2. 单击**“设置”**。
    3. 在“**常规**”选项卡上的“**订阅**”下，选中以下复选框：“**将管理员创建的固定计划永久转换为用户创建的自定义计划”。**（**您无法撤消此操作**）。
    4. 单击**“保存”**。

在站点上启用自定义计划时，订阅的所有固定计划将转换为等效的自定义计划。