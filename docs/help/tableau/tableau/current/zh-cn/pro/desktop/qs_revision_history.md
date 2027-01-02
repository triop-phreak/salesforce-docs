---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e323d458ea19be9fa29b95dca4ce7a39b785a5e18071a3865fbc87995935a67e
title: 处理内容修订
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6214e082d31c010dc44ea6d493cb5e372a0c53477a0ca02605e172bf2bb94a9
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 处理内容修订

当您发布工作簿或数据源时，版本将保存在 Tableau Server 和 Tableau Cloud 的修订历史记录中。您可以随时恢复到以前的版本。

## 修订历史记录的所需权限

若要访问修订历史记录，您必须具有“Creator”或“Explorer（可发布）”站点角色，另外还要具有下列权限，具体情况视内容类型而定： 

- 项目：查看和保存
- 项目中的工作簿：查看、保存以及下载工作簿/另存为
- 项目中的数据源：查看、保存和下载数据源

对于项目中的虚拟连接，您必须具有“Creator”站点角色以及“查看”和“覆盖”权限。有关详细信息，请参见 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/dm_vconn_use.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-cn/dm_vconn_use.htm) 帮助中的“使用虚拟连接”。（虚拟连接需要“数据管理”。有关详细信息，请参见[关于数据管理](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)。)

## 发布内容

在 Tableau Desktop 中，单击“服务器”\>“发布工作簿”或“服务器”\>“发布数据源”。对工作簿或数据源进行更改，然后使用相同的名称将其发布到相同项目。（您将需要确认需要覆盖现有内容。）

您还可以通过在 Tableau Server 和 Tableau Cloud 的 Web 创作界面中编辑和保存工作簿来保存工作簿修订。

![发布工作簿的 Tableau 服务器路径。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_publish.png)

## 查看修订历史记录

- 单击工作簿或数据源旁边的动作菜单 (**...**)，然后单击“修订历史记录”。
    
    下图显示了工作簿的修订历史记录。
    
    ![修订历史记录表，包括修订号、发布者和发布日期。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_action.png)

## 管理修订

### 预览工作簿修订

- 从修订的操作菜单 (**...**) 中，选择“预览”。
    
    ![包含预览选项的修订上下文菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_preview.png)
    
    如果预览可用，则会在浏览器内的新标签中打开预览。对于无法在服务器上预览的工作簿（例如具有 OAuth 数据连接的工作簿），您可以下载修订，然后在 Tableau Desktop 中将其打开。

### 下载工作簿或数据源修订

1. 从修订的操作菜单 (**...**) 中，选择“下载”。
    
    ![修订的上下文菜单，其中包含下载选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_download.png)
2. 在 Tableau Desktop 中打开下载的文件。

### 为工作簿或数据源修订添加注释

通过向修订添加注释，帮助其他人了解对工作簿或数据源所做的更改。任何可以访问修订历史记录的用户都可以向修订添加注释。您无需是工作簿或数据源的所有者即可添加注释。

1. 从修订的操作菜单 (**...**) 中，选择“更新注释”。
    
    ![包含更新注释选项的修订上下文菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_notes.png)
2. 输入有关该修订的注释。
3. 选择“更新”。

### 还原工作簿修订

- 在修订历史记录中，选择修订，然后单击“还原”。
    
    ![恢复以前的工作簿修订的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revihistory_restore.png)
    
    还原的版本会变为当前版本。
    
    **注意**： 如果无法直接在服务器上还原修订，则可以下载此修订，在 Tableau Desktop 中将其打开，然后重新发布该修订。

### 还原需要数据库凭据的工作簿

如果工作簿使用一个提示输入用户名和密码的实时数据连接，您可以选择为连接嵌入凭据。如果工作簿使用的数据源包含多个连接，则您可能需要为每个连接提供凭据。

如果工作簿使用包含已计划刷新和嵌入式凭据的数据提取，您将需要编辑数据连接以提供凭据。

### 还原数据源修订

出于各种原因（例如，数据提取通常位于刷新计划上），数据源以前的修订将不会包括数据提取，因为那时候数据提取已发布。若要还原数据提取，您可以下载数据源以前的修订（.tdsx 格式），在 Tableau Desktop 中打开，并重新发布数据提取。

有关详细信息，请参见[潜在的修订历史记录问题](#more-notes)下的[数据更改和删除](#data-changes)。

1. 登录到 Tableau Server 或 Tableau Cloud 编辑环境，导航到数据源，并打开其修订历史记录。
2. 从修订的操作菜单 (**...**) 中，单击“下载”。
    
    ![“下载”菜单的屏幕截图](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_download.png)
3. 在 Tableau Desktop 中打开下载的文件，然后以相同的名称将其重新发布到 Tableau Server 或 Tableau Cloud 站点上的同一位置（确认想要覆盖现有版本）。
    
    上载的版本会变为最新版本。

### 从历史记录中删除工作簿或数据源修订

1. 从修订的操作菜单 (**.。.**) 中，单击“删除”。
    
    修订历史记录列表会进行更新以指明修订已被删除。
    
    ![名为“预测”的工作簿的修订历史记录表。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/revhistory_deleted.png)

## 潜在的修订历史记录问题

### 使用相同的名称覆盖内容

如果不同作者使用相同名称发布工作簿或数据源，则最近的作者将成为该内容的所有者，并且可以看到其整个修订历史记录。

### 数据更改和删除

- 下载的工作簿和数据源包含其数据提取或数据连接的最新配置。如果在修订之间更改了数据模型或数据连接，则您可能需要更新下载的工作簿或数据源。
- 使用 .xls 或 .csv 文件的工作簿和数据源的修订将随该数据的数据提取一起保存。
- 将为具有直接连接的 hyper 文件保存修订。不会为数据提取保存修订。
- 如果从站点删除工作簿或数据源，则所有修订也将被删除。

### 打开和关闭修订历史记录

在 Tableau Server 上，服务器管理员可以禁用特定站点的修订历史记录。

如果修订历史记录已打开然后已关闭，则会保留已保存的修订，新修订将覆盖最新版本。如果后来再次打开修订历史记录，则将从上次保存的修订版开始进行版本编号。

如果您是 Tableau Server 管理员，请参见[使用户能够保存修订历史记录](https://help.tableau.com/current/server/zh-cn/revision_history_maintain.htm "在新浏览器选项卡中打开链接的文章")，了解有关修订历史记录设置的详细信息。