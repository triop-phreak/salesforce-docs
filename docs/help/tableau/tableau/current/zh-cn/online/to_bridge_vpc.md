---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ba5a1d4b23b60bb3bcb0bce53e33dfb72fb3de816effb00a52b27884a60db18
title: 连接到私有云数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06a7b2dcfd950abc2a6b3ca3889995b917a92b2d9651f4af9f6d1819d85e7b19
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 连接到私有云数据

本主题介绍数据源所有者如何发布连接到云数据的数据源，如 Amazon Redshift 和 Snowflake，这些数据源只能从专用网络访问。

连接到私有云数据的数据源依赖于 Tableau Bridge 来使数据保持最新。在大多数情况下，Tableau Cloud 在发布过程中将自动检测是否需要 Bridge。但是，在某些情况下，您可能需要手动配置连接，以确保使用 Bridge。

发布连接到云数据的[虚拟连接](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_conn.htm)时，无需额外步骤即可使用 Bridge。

本主题中描述的任务假定 Bridge 已设置，并且由站点管理员维护。

Bridge 支持使工作簿中嵌入的数据源的数据保持最新。请参见[使用嵌入式数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_eds.htm)。

## 限制

对于某些基于私有云的数据源，Bridge 不支持实时连接。其中包括 Google Drive、Box、OneDrive、Dropbox 和 Azure Data Lake Storage Gen2。使用数据提取连接来使数据保持最新。连接到这些基于私有云的数据源时，请使用 Bridge 客户端版本 20224.23.0209.1653 或更高版本。升级客户端后，重新发布您的数据源。

## 为基于私有云的数据源设置计划

使用以下过程确保使用 Bridge 计划来使基于私有云的数据源的数据提取保持最新。

1. 按照 Tableau 用户帮助中[发布数据源](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources.htm)主题中的步骤1-7 进行操作。
2. 如果尚未登录到 Tableau Cloud，请登录并导航到数据源。
3. 从数据源页面中，单击“连接”选项卡，并选中连接旁边的复选框。
4. 从连接旁边的“操作”下拉菜单中，选择“编辑连接”。
5. 在“网络类型”旁边的对话框中，选择“专用网络”单选按钮，并单击“保存”。
    
    ![“编辑连接”对话框，突出显示了网络类型选择，其中包括两个选项：“Tableau Online”或“私有网络”。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_site_editconnection_private.png)
    
    **关于切换网络类型**
    
    更改网络类型不会更改数据源的现有计划使用的网络类型。
    
    如果更改具有与其关联的现有计划的数据源的网络类型，则必须创建新计划。这也意味着，如果在更改网络类型之前创建了刷新计划，则必须在使用“立即运行”选项之前将其删除。有关删除刷新计划的详细信息，请参见[删除刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm#schedule_delete)。
    
    您可以继续执行下一步，以便在创建新的依赖于 Bridge 的刷新计划时自动删除以前的 Bridge 刷新计划。
6. 据您需要配置的计划，请执行以下步骤之一：
    
    - 对于 Bridge 刷新计划，请按照此处描述的步骤操作：[添加或更新现有计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm#new_change_after_publish)。
    - 对于 Bridge 旧版计划，请按照此处描述的步骤操作：[添加新的或更新现有 Bridge 旧版计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm#Add)。
    
    **注意：**如果您以前设置了 Tableau Cloud 刷新计划，则在保存依赖于 Bridge 的计划时将其自动删除。
7. 单击“计划刷新”按钮。

## 发布使用实时连接、基于私有云的数据源

使用以下过程确保使用 Bridge 实时查询使基于私有云的数据源保持最新。

Bridge 不支持为某些基于私有云的数据源刷新与池的实时连接。有关详细信息，请参见[限制](#limitations)。[限制](#limitations)

1. 在 Tableau Desktop 中，创建数据源。
2. 选择“服务器”\>“发布数据源”以开始发布过程。如果您尚未登录到 Tableau Cloud，系统将提示您登录。
3. 在“将数据源发布到 Tableau Cloud”对话框中，配置各种数据源选项，并确保执行以下操作：
    
    - 在“身份验证”下，单击“编辑”并选择“嵌入式密码”。
    - 根据数据源连接到的数据或者您配置数据源的配置方式，该对话框可以默认发布实时连接，或为您提供发布实时连接或数据提取的选项。如果提供了选项，请选择“维护实时连接”。
4. 单击“发布”按钮。这将打开一个对话框。
5. 在对话框中，单击“使用 Bridge 发布”按钮。这将打开一个浏览器窗口，并显示 Tableau Cloud。
    
    ![Tableau Cloud 错误消息可能会建议将 Tableau Cloud 添加到授权数据提供商列表中。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_publish_vpc_live.png)
6. 在“发布完成”对话框中，单击“完成”按钮。
7. 从数据源页面中，单击“连接”选项卡，并选中连接旁边的复选框。
8. 在“网络类型”旁边的对话框中，如果未自动选择，请选择“专用网络”单选按钮，并单击“保存”。
    
    ![“编辑连接”对话框，突出显示了网络类型选择，其中包括两个选项：“Tableau Online”或“私有网络”。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_site_editconnection_private.png)

## 发布基于已启用 OAuth 的私有云的数据源

Tableau Bridge 在连接到使用 OAuth 的私有数据和使用 OAuth 的公共数据（如果其联接到私有数据）时支持 OAuth。对于大多数数据源，支持实时连接和提取的数据。有关 OAuth 支持的 Bridge 连接器的列表，请参见[身份验证](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm#Authenti)”。

**注意**：对于 Azure 数据源，当使用 OAuth 作为身份验证类型时，数据源必须通过 Tableau Cloud 而不是 Tableau Desktop 发布。

OAuth 支持保存的凭据或托管的密钥链连接器。功能类型取决于您使用的连接器。

1. 在 Tableau Desktop 中，连接到存放在私有云数据库中的数据。
2. 根据连接器，系统可能会提示您选择身份验证类型。如果提供了选项，请选择“使用 OAuth 登录”。
3. “数据源”页面将打开，以便您能够准备要分析的数据并开始构建视图。
4. 选择是作为实时连接发布还是作为数据提取发布。某些数据源（例如 Salesforce）不支持实时连接。
5. 对于数据提取，单击“工作表”选项卡以创建并保存数据提取。
6. 选择“服务器”\>“发布数据源”以开始发布过程。如果您尚未登录到 Tableau Cloud，系统将提示您登录。
7. 在“身份验证”下，单击选择身份验证类型。显示的选项取决于数据源。在大多数情况下，建议使用已保存的凭据。有关详细信息，请参见[使用保存的凭据刷新数据](https://help.tableau.com/current/online/zh-cn/to_fresh_data_saved_credentials.htm)。

- 如果您在“我的帐户设置”中保存了凭据数据源，请选择“已嵌入”<_数据源名称_\>。
- 对于提取的数据，选择是否允许刷新访问。当您允许对数据提取进行刷新访问时，系统会提示您设置计划。若要计划刷新，您必须使用嵌入式凭据。

9. 当需要 Bridge 时，您的连接将在发布操作期间被检测为“私有”。若要更改网络连接状态，请单击“操作”菜单，然后选择“编辑连接”。