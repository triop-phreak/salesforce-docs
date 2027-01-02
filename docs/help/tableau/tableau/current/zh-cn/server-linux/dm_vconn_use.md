---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65e41a46bf2ebf492be16455c289d412d00d2ab1526149b8bf455b7c5020caae
title: 使用虚拟连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_vconn_use.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_use.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58d8536b48db955772938ab38bb86c6e5f45499a276f319d465ed470ec57d584
description: Connect to, edit, and manage revisions of a published virtual connection.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 使用虚拟连接

发布虚拟连接并设置权限后，用户可以使用与用户访问 Tableau 中的所有数据相同的方式连接到数据。当您必须编辑虚拟连接或连接中的数据策略时（例如，当基础架构更改时），只需在虚拟连接编辑器中打开连接，进行更改，然后保存或发布更新。您还可以使用虚拟连接替换工作簿中的现有数据源。

## 连接到虚拟连接

对于 Tableau Cloud 或 Tableau Server 中的 Web 制作

1. 在主页或“浏览”页面上，单击“新建”。
2. 选择要创建的内容类型：工作簿、流程或已发布数据源。
3. 在“连接到数据”>“此站点上”>“连接类型”下拉菜单中，选择“虚拟连接”。
4. 选择连接的名称，然后单击“连接”。

对于 Tableau Desktop 和 Tableau Prep：

1. 在“连接”窗格上的“搜索数据”下，单击“Tableau Server”。
2. 输入服务器名称并单击“连接”，或单击“Tableau Cloud”。
3. 输入提示您提供的信息。
4. 在“搜索数据”对话框中，从“内容类型”下拉菜单中选择“虚拟连接”。
5. 选择连接的名称，然后单击“连接”。

**注意：**使用虚拟连接进行连接时无需输入凭据。用于访问数据的凭据嵌入在连接中。

## 编辑虚拟连接或数据策略

编辑已发布虚拟连接时，连接在当前已发布状态下仍可供用户使用。有关详细信息，请参见[发布虚拟连接并设置权限](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_publish_save.htm)。

若要编辑连接，请从“浏览”页面导航到该连接。请注意，即使数据库凭据嵌入在连接中，也只有拥有数据库凭据的用户才能对虚拟连接进行任何更改。

1. 从下拉菜单中，选择A“所有虚拟连接”，然后选择要编辑的连接。
2. 单击“编辑虚拟连接”。
3. 输入提示您提供的用于连接的信息。若要编辑连接，您必须输入访问数据所需的凭据。
4. 单击“登录”。
5. 在虚拟连接编辑器中，进行更改，然后保存草稿或发布连接。

### 响应基础架构更改

当虚拟连接中的基础架构发生更改时（例如，添加或删除表，或者添加或重命名列），您必须编辑虚拟连接以反映架构更改，然后重新发布连接。（如果连接有数据提取，请记得刷新数据提取。）这样，您可以在向所有人公开新数据之前添加或编辑连接中的表、列和策略。

## 使用虚拟连接修订历史记录

当您发布虚拟连接时，版本将保存在 Tableau Cloud 或 Tableau Server 的修订历史记录中。您可以随时恢复到以前的版本。

若要访问修订历史记录，您必须具有“Creator”站点角色以及“查看”和“覆盖”权限。

若要查看虚拟连接修订历史记录，请单击虚拟连接的操作菜单 (...)，然后单击“修订历史记录”。

![包含“修订历史记录”的操作菜单将突出显示](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_vconn_rev_hist_menu.png)

### 恢复或删除虚拟连接修订

若要恢复虚拟连接修订，请选择一个修订，然后单击“打开”。然后系统会提示您放弃现有版本的连接。当您单击“放弃并继续”时，您选择的修订版将成为连接的当前版本。

![包含“放弃并继续”的“打开修订”对话框将突出显示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_vconn_rev_hist_replace.png)

若要删除修订，请从修订的操作菜单 (...) 中，单击“删除”。

![包含“删除...”的修订操作菜单将突出显示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_vconn_rev_hist_del.png)

## 用虚拟连接替换工作簿中的现有数据源

对于 Tableau Cloud 或 Tableau Server 中的 Web 制作

1. 下载工作簿。有关详细信息，请参见 Tableau Desktop 帮助中的[下载视图和工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/export.htm)。
2. 在 Tableau Desktop 中，打开工作簿并将其现有数据源替换为虚拟连接。有关详细信息，请参见 Tableau Desktop 帮助中的[替换数据源](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_replace.htm)。
3. 在 Tableau Desktop 中，将工作簿上载到您的 Tableau Cloud 或 Tableau Server 站点。有关详细信息，请参见 Tableau Desktop 帮助中的[将工作簿上载到 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/upload.htm)。
4. 在 Tableau Cloud 或 Tableau Server 中，单击“发布”将更改保存到服务器。

对于 Tableau Desktop：

1. 打开工作簿并将其现有数据源替换为虚拟连接。有关详细信息，请参见 Tableau Desktop 帮助中的[替换数据源](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_replace.htm)。
2. 重新发布工作簿。有关详细信息，请参见 Tableau Desktop 帮助中的[用于发布工作簿的简单步骤](https://help.tableau.com/current/pro/desktop/zh-cn/publish_workbooks_share.htm)。

## 谁可以执行此操作

若要使用虚拟连接，您必须是服务器管理员、站点管理员 Creator 或 Creator。

若要编辑虚拟连接或数据策略，您必须

- 拥有虚拟连接所连接到的数据库的凭据，并且
- 是服务器或站点管理员，或是 Creator。

若要迁移现有内容以使用虚拟连接，您必须

- 是服务器或站点管理员，或者
- 是同时担任数据源所有者的 Creator。