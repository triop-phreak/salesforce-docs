---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2f3d0b1f83695992bafc5efe1beb211e12dbdc5c84aa1ada4976f3c0d582ef1
title: 权限数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cc7624ff2052bd92616a4094e63e02b41b572e8ba194c6841c6e302cb1e3de1
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[跳转到主要内容](#main-content)

# 权限数据源

权限包含对站点上所有用户和内容的显式权限。管理员可以使用数据源来识别权限安全方面的漏洞，并确保只有适当的用户才能访问内容项。

**注意：**站点角色确定用户可以拥有的最大能力。例如，Viewer（查看者）不能进行 Web 编辑，即使在用户或组规则中允许他们这样做。根据评估权限的顺序，用户可能具有与数据源中所列出能力不同的能力。有关详细信息，请参见[有效权限](https://help.tableau.com/current/online/zh-cn/permission_effective.htm)。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：哪些用户和组有权访问内容？

使用这些步骤创建一个视图，显示哪些用户和组有权访问内容。

1. 连接到“权限”数据源。
2. 从“数据”窗格中，将“Item Type”（项类型）、“Item Name”（项名称）、“Item Parent Project Name”（项父项目名称）和“Controlling Permissions Project Name”（控制权限项目名称）拖到“行”功能区。这将创建站点内容的分层视图并显示权限的确定方式，例如，权限是在项目级别还是在个别内容项上设置的。
3. 从“数据”窗格中，将“Grantee Name”（被授权人名称）和“Grantee Type”（被授权人类型）拖到“行”功能区。添加这些维度可以显示有权访问内容的用户和组。
4. 从“数据”窗格中，将“Capability Type”（能力类型）拖到“行”功能区。显示用户和组的能力。

## 锁定的项目和继承的权限

当项目被锁定时，它包含的内容项会从该项目继承其权限。这些项包括工作簿、数据源和 Prep 流程。他们没有自己的明确权限规则。

在“Permissions”（权限）数据源中，锁定项目中的内容项显示为一行，其中“Grantee Name”（被授权人名称）和“Capability Type”（能力类型）为 null。null 值意味着该项从控制项目继承其权限，“Controlling Permissions Project Name”（控制权限项目名称）字段标识该项目。它们并不表示数据中存在空白或缺少访问权限。

若要查找适用于内容项的权限，请使用以下步骤：

1. 连接到“Permissions”（权限）数据源。
2. 从“数据”窗格中，将“Item Name”（项名称）、“Item Type”（项类型）、“Controlling Permissions Project Name”（控制权限项目名称）、“Grantee Name”（被授权人名称）和“Capability Type”（能力类型）拖到“行”功能区。
3. 从“数据”窗格中，将“Item Name”（项名称）拖到“筛选器”功能区，然后从锁定项目中选择一个内容项。该项显示的“Grantee Name”（被授权人名称）和“Capability Type”（能力类型）值均为 null。
4. 编辑“Item Name”（项名称）筛选器，然后按“Controlling Permissions Project Name”（控制权限项目名称）字段中的项目名称进行筛选。该视图显示适用于内容项的被授权人和能力。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“权限”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“项 LUID = 项 LUID”上将“站点内容”联接到“权限”（左联接）
- 在“用户 LUID = 用户 LUID”上将“权限”联接到“TS 用户”
- 在“被授权人 LUID = 组 LUID”上将“权限”联接到“组”（右联接）

> [!TIP]
> 
> **提示：**若要简化分析，请删除“所有用户”组规则或编辑规则以移除权限。

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“权限”数据源中包含的字段。每行数据对应用户、内容项和权限能力的组合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>字符串</td><td>对项执行给定操作的能力。选项包括查看、筛选、下载或删除，并且对于项类型而言是唯一的。对于已锁定项目中的内容项，此值为 null。</td></tr><tr><td>Permissions Description</td><td>字符串</td><td>权限值的描述。</td></tr><tr><td>Permission Value</td><td>数字</td><td>内容项的显式权限的数字表示形式。较低的值表示优先。例如，允许向某个组中的用户授予能力 (7) 优先于拒绝向该组授予能力 (8)。</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>字符串</td><td>被授权人的 LUID。用户 LUID 或组 LUID。主要用于通过 REST API 引用内容。</td></tr><tr><td>Grantee Name</td><td>字符串</td><td>被授权人的名称。用户电子邮件或群组名称。对于已锁定项目中的内容项，此值为 null。</td></tr><tr><td>Grantee Type</td><td>字符串</td><td>被授权人的类型。用户或组。</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>字符串</td><td>控制嵌套项目权限的项目的名称。对于锁定项目中的内容项，此字段标识该项从中继承其权限的项目。有关详细信息，请参见<a href="#locked-projects" class="xref">锁定的项目和继承的权限</a>。</td></tr><tr><td>Item Hyperlink</td><td>字符串</td><td>站点上指向该项的完整 URL。对于在仪表板上创建超链接很有用。</td></tr><tr><td>Item LUID</td><td>字符串</td><td>项的 LUID。LUID 在每个项类型和站点内都是唯一的。主要用于通过 REST API 引用内容。</td></tr><tr><td>Item Name</td><td>字符串</td><td>项的显示名称。</td></tr><tr><td>Item Parent Project Name</td><td>字符串</td><td>项的父项目的名称。</td></tr><tr><td>Item Type</td><td>字符串</td><td>内容项的类型。例如数据源、Prep 流程、项目或工作簿。</td></tr><tr><td>Top Parent Project Name</td><td>字符串</td><td>项的顶级项目的名称。</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字符串</td><td>Tableau Cloud 站点的 LUID。主要用于通过 REST API 引用内容。</td></tr><tr><td>Site Name</td><td>字符串</td><td>Tableau Cloud 站点的名称。</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)。</td></tr><tr><td>User Email</td><td>字符串</td><td>拥有显式权限的用户的电子邮件地址。</td></tr><tr><td>User LUID</td><td>字符串</td><td>拥有显式权限的用户的 LUID。</td></tr><tr><td>User Site Role</td><td>字符串</td><td>用户的站点角色。</td></tr><tr><td>Has Permission?</td><td>计算字段</td><td>指明是否允许被授权人访问某个项。不考虑“站点管理员”能力。站点管理员拥有的权限多于计算捕获的权限。</td></tr></tbody></table>