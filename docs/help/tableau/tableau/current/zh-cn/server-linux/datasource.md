---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 015e34c0c4eb7a57e3720e99b826b5fb8677680ae7ce213e60a80f8b522070e1
title: Tableau Server 数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a72c84c16e8a9084abfa85a9b89c9965c1e2b5c4e615a683588989f8ee18ae81
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[跳转到主要内容](#main-content)

# Tableau Server 数据源

当 Tableau 用户希望共享他们创建的数据连接时，可以将数据源发布到 Tableau Server。将数据源发布到服务器后，其他用户可以从自己的工作簿中连接到该数据源。当 Tableau 数据源中的数据更新时，连接到该数据源的所有工作簿都将获得更改。

期望使用 Windows 版 Tableau Server？请参阅 [Tableau Server 数据源](https://help.tableau.com/current/server/zh-cn/datasource.htm "在新浏览器选项卡中打开主题")。

Tableau Server 数据源由描述以下内容的元数据组成：

- **连接信息**：定义数据是实时数据库还是数据提取，以及将其中哪个数据引入 Tableau。
- **自定义和清理**：包括可促进数据有效使用的信息。例如，计算、集、组、数据桶、参数、自定义字段格式等等。
- **数据访问和刷新说明**：包括基础数据库服务器的位置（在本地还是在云中）、基于文件的数据的网络路径、诸如凭据或访问令牌等安全信息，以及相关信息。

除了帮助用户实现数据一致性和可靠性外，Tableau 数据源还为管理员提供了优势。由于多个工作簿可连接到一个数据源，因此您可以最大程度地避免数据源扩散，并节省存储空间和处理时间。当下载连接到具有数据提取连接的 Tableau 数据源的工作簿时，数据提取将保留在服务器上，从而可减少网络流量。最后，如果连接需要数据库驱动程序，则您只需要在服务器上（而不是每个用户的计算机上）安装和维护驱动程序。如果使用 Tableau Cloud，则所有支持的驱动程序都可供发布到站点的数据源使用。

## 管理数据源

如果具有以下访问权限级别之一，您可以对数据源执行部分或全部管理任务：

- 站点或服务器管理员
- 数据源所发布到的项目的项目主管或所有者
    
    只有某些站点角色才具有完全项目主管访问权限。有关信息，请参见[项目级管理](https://help.tableau.com/current/server-linux/zh-cn/projects.htm#project-admin)。
- 数据源所有者

除非您是站点或服务器管理员，否则可能无法访问所有管理任务。举例来说，如果“权限”菜单不可用，则可能是项目权限已锁定，从而拒绝对单独工作簿和数据源设置权限。

**提示：**最佳做法是指派一个人或一个团队来管理发布到项目或整个站点的所有数据源，以便能依据同一组准则来维护所有数据源。

若要执行您具有访问权限的管理任务，请执行以下操作：

1. 登录到站点，并在“内容”选项卡上选择“浏览”\>“数据源”。
2. 在数据源上，选择“操作”(...) 菜单。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/data_source_actions_server.png)

- 新建工作簿或下载：在连接到此数据源的浏览器环境中创建新工作簿。或者下载数据源以在本地使用。
- **标记：**添加或移除关键字标记。标记可包含一个或多个单词，由逗号分隔。
- 移动：将数据源从一个项目移到另一个项目。这需要对每个项目进行特定设置。有关信息，请参见[移动资产的要求](https://help.tableau.com/current/server-linux/zh-cn/projects_add.htm#move-perms)。
- **权限：**查看或更新用于指定哪些用户或组能够连接到、修改或下载数据源的权限。如果此操作不可用，则项目权限可能已锁定，并且只有项目主管或管理员才能更改权限。
- **更改所有者：**将某人设为所有者会为其授予完全访问权限。
- **刷新数据提取：**如果数据源包括数据提取，则可以将数据提取分配给刷新计划。
    
    有关详细信息，请参见[按计划刷新数据](https://help.tableau.com/current/server-linux/zh-cn/schedule_add.htm)。
- **查看数据源的修订历史记录**
- **删除：** 删除数据源会影响连接到该数据源的工作簿。在删除数据源之前，请确保没有工作簿连接到该数据源，或者编辑相关工作簿以使用另一个数据源。

对于作为代理连接的数据源，管理员可以了解用户如何向数据库进行身份验证，以及是否安装了适当的驱动程序。有关信息，请参见[数据库驱动程序](https://help.tableau.com/current/server-linux/zh-cn/dbdriver.htm)和[数据安全](https://help.tableau.com/current/server-linux/zh-cn/security_data.htm)。

## 限制

已发布数据源通常充当精心策划和值得信赖的数据源。因此，如何修改和使用它们是有限制的。

无法编辑别名和计算。

- 无法创建新的别名。可以复制字段，并可以为副本指定别名。
- 可以创建新的计算。也可以编辑现有的计算和编辑副本。

无法编辑关系和联接。

已发布数据源无法在联接或关系中使用。

- 使用混合来合并已发布数据源。