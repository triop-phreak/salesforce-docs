---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53ecfc6056eea5596c1616900cc006a11a988501a9e84b5fc038b403aef40fc2
title: LinkedIn Sales Navigator（已弃用）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff38cd3a3004a776df5fa4dc9039465c867c31b3b9670abd444a20361b15dfb1
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[跳转到主要内容](#main-content)

# LinkedIn Sales Navigator（已弃用）

本文介绍如何将 Tableau 连接到 LinkedIn Sales Navigator 数据库并设置数据源。

> [!WARNING]
> 
> **警告：**LinkedIn Sales Navigator 连接器将于 2026.3 版本发布时（2026 年秋季）停用。自 2023.1 版本起， 连接器已弃用。您可以使用该连接器，直至其停用为止。一旦连接器停用，它就会从 Tableau 用户界面中移除，使用该连接器的任何数据源将不再按预期工作。

**注意：**Microsoft 限制了 LinkedIn Sales API，这限制了我们创建替换连接器的能力。有关详细信息，请参见此 Microsoft 文档。

## 开始之前

在开始之前，请获取您的 LinkedIn Sales Navigator 帐户的电子邮件地址或电话号码，以及密码。

您需要 Sales Navigator Enterprise 计划和 Sales Navigator 管理员或报告权限。请注意，报告用户不会占用合同上的 Sales Navigator 席位。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“LinkedIn Sales Navigator”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 选择“登录”以在默认浏览器中向 LinkedIn 进行身份验证。
    2. 输入您的 LinkedIn Sales Navigator 帐户电子邮件或电话号码，以及密码。
    3. 选择“登录”。
    4. 收到通知时关闭浏览器窗口。
    5. 在“LinkedIn Sales Navigator 连接”对话框中，选择以下各项：
    
    - 合同：“自定义”或“全部”
    - 日期范围：“相对”或“固定”
    
    7. 选择“连接”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在访问 LinkedIn 时遇到问题。请与网络管理员或数据库管理员联系。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 选择标准连接或创建您自己的自定义连接。
        
        在“标准连接”下，您可以从代表常见方案和用例的预定义表和联接选项列表中进行选择。 或者，在“表”下，您可以选择表或按名称搜索表。
    3. 将标准连接或表拖到画布，然后选择工作表标签以开始分析。

## 使用加速器

您可以使用加速器快速构建专为 Tableau Desktop 和 Tableau Cloud 上的关键业务指标打造的信息性仪表板设计。有关详细信息，请参见[使用加速器快速可视化数据](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)。

## 日期范围选择可能会影响性能

运行分析时，人们往往会收集尽可能多的数据。Tableau 在检索数据之前并不知道特定日期范围内有多少数据。为此，您应首先限制日期范围，然后在评估性能之后再扩展。

## 刷新 LinkedIn Sales Navigator 数据

单击工作表标签后，Tableau 将通过创建数据提取来导入数据。Tableau Desktop 仅支持 LinkedIn Sales Navigator 的数据提取。请注意，初始数据提取可能需要一些时间。

若要刷新，请选择“数据”>“\[数据源名称\]”>“数据提取”>“刷新”。