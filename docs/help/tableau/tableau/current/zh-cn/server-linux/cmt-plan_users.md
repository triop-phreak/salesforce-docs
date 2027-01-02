---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f2c9e0a9774212bb62211eba7ecfe7e0feb1ae8f9b7b56a66da0f211863e8b9
title: 迁移计划：权限和所有权
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-plan_users.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c5c01c46154fd7f42e7e6dd9d4ed9800d0139f6cf829bb4ed7fc418cedc460a
description: Map user, group, and domain permissions and ownership when migrating content.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移计划：权限和所有权

Content Migration Tool 允许您将工作簿和数据源权限复制到位于不同网络域或者用户名或组语法存在差异的 Tableau 环境中。在将内容发布到目标位置之后，您可以创建用户权限映射，以自定义和保护内容。如果已在规划阶段的早期与“应用用户映射”一起选择了Copy Project Permissions、Copy Workbook Permissions或Copy Data Source Permissions，则应用映射。

有关详细信息，请参见[迁移计划：源项目](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_source_projects.htm)、[迁移计划：工作簿](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_workbooks.htm)和[迁移计划：已发布数据源](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_datasources.htm)。

## 映射限制

- 如果 Content Migration Tool 在目标位置中找不到映射的用户或组，它将停止迁移过程。第一次失败后不会检查后续用户或组权限映射，并且必须再次运行计划。
- 如果源内容具有多个具有相同名称的用户和组的权限，则 Content Migration Tool 无法复制权限。仅当存在来自单独域的重复用户或组名称时，才会发生这种情况。

## 步骤 1：添加映射

若要添加用户权限映射，请单击“Add Mapping”，并选择是更改域、用户、组的名称，还是从逗号分隔值 (CSV) 文件导入映射。如果 Content Migration Tool 无法在目标位置中匹配权限，则不会迁移源内容。

![用户映射附加界面，具有域、用户和组映射选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-add.png)

### 域映射

域权限映射适用于目标位置中的所有用户和组。如果您不确定源域或目标域，则可以在 Tableau 站点上检查用户和组页面。如果已选择本地用户预配，则必须将域指定为“`local`”。

![显示源域和目标域字段的域映射界面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-domain-mapping.png)

### 用户映射

用户权限映射使用语法 `domain\user` 自动填充来自源和目标位置的用户列表。您不能输入和保存不存在的用户名。

**注意：**在同一站点上的项目之间迁移时，目标位置和用户列表将相同。您可以使用映射在站点上将内容所有权从 `User_A` 更新为 `User_B`。

![用户映射附加界面，具有域、用户和组映射选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-mapping.png)

### 组映射

组权限映射使用语法 `domain\group` 自动填充来自源和目标位置的用户列表。您不能输入和保存不存在的组的名称。

![显示源和目标组映射选项的编辑映射界面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-group-mapping.png)

## 从 CSV 文件导入映射

从版本 2021.4 开始，您可以导入包含域、用户和组映射的 CSV 文件，以快速准备数据以进行迁移。导入映射允许您在 Content Migration Tool 外部批量创建和编辑映射，从而减少运行迁移计划所需的手动步骤。若要导入映射，请从“添加映射”菜单中选择“从文件导入”。

### CSV 文件格式要求

在创建用于导入映射的 CSV 文件时，请确保文件满足以下要求：

- 文件不包括列标题。Tableau 假设每一行都代表一个映射。
- 该文件每行包含三个逗号分隔值：映射类型、源域/用户/组以及目标域/用户/组。
- 如果服务器使用 Active Directory 身份验证或“本地”（假设使用了本地身份存储），则为用户名和组包括域。

您必须为映射类型指定“域”、“用户”或“组”，如下表所示。源和目标列提供 Active Directory 和本地身份存储的示例语法。CSV 文件中的实际值会因您的组织而异。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">映射类型</td><td style="font-weight: bold;">源</td><td style="font-weight: bold;">Destination</td></tr><tr><td>domain</td><td><code>&lt;domain&gt;</code></td><td><code>&lt;domain&gt;</code></td></tr><tr><td>用户</td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name</code>&gt;</td></tr><tr><td>组</td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td></tr></tbody></table>

### 导入用户权限映射

在 Content Migration Tool 中导入用户权限映射：

1. 单击“添加映射”，然后选择“从文件导入”。
2. 在对话窗口中，单击“导出 CSV”以导出包含源站点中所有用户和组的 .csv 文件。在文本编辑器中编辑生成的文件以添加目标站点的映射。
    
    如果您已有映射文件，请跳至步骤 3。
    
    **注意：**导出的 CSV 文件不包括来自源站点的域。必须手动将域添加到 CSV 以创建域映射。
3. 单击“导入映射”并选择要导入的映射文件。

Content Migration Tool 将在导入文件时验证映射是否存在错误。如果检测到错误，您必须修复 CSV 文件中的每个错误，然后再次导入该文件。

### CSV 导入示例

以下示例显示了一个包含多种映射类型的 CSV 文件。

user,local\\hwilson,companyx.lan\\henry.wilson
user,local\\jjohnson,companyx.lan\\janna.johnson
user,local\\mkim,companyx.lan\\michele.kim
user,local\\fsuzuki,companyx.lan\\fred.suzuki
user,local\\awang,companyx.lan\\alan.wang
user,local\\snguyen,companyx.lan\\susan.nguyen
user,local\\lrodriguez,companyx.lan\\laura.rodriguez
user,local\\agarcia,companyx.lan\\ashley.garcia
group,local\\All Users,companyx.lan\\All Users
group,local\\Finance Team,companyx.lan\\Finance Group
domain,dev.mycompany,prod.mycompany

导入 CSV 时会显示一个预览窗口，其中显示已移除、已添加或更新、未更改和忽略的映射。检查映射更改是否正确，并单击“接受”。

![用户映射附加界面，具有域、用户和组映射选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-import-preview.png)

成功导入映射后，您可以编辑、删除或更改映射顺序，如步骤 2 中所述。

## 步骤 2：更改映射顺序

创建权限映射后，可以使用 Up 或 Down 选项更改顺序，以确定在迁移期间何时处理映射。当在权限映射中处理域、用户或组时，将忽略源域、用户或组的任何后续映射。

在下面的示例中，`User_A` 的权限映射到 `User_B`。 Content Migration Tool 将忽略第二个权限映射，因为已处理 `User_A`。

![用户映射界面，具有编辑、删除和重新排序映射的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-order_example.png)

在下面的示例中，第一个权限映射将所有用户的域关联到 `prod`。Content Migration Tool 将忽略第二个权限映射，因为已处理 `User_A` 的域。

![用户和域映射界面，具有编辑和重新排序选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-user-override_example.png)

## 步骤 3：继续下一步

准备就绪后，单击“Next ”继续进行规划阶段的[迁移计划：迁移脚本](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_scripts.htm)部分。

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。