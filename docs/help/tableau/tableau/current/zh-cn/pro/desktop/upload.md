---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bb48f07c7cffa56c04b871c159f2c93ed8679e220ac27b86b9cab2a0d33cbb3
title: 将工作簿上载到 Tableau 站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e540bb2940f92e8db5067bcb1487879045091db8e92aa32e9fe95d28014a324
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[跳转到主要内容](#main-content)

# 将工作簿上载到 Tableau 站点

您在 Tableau Cloud 或 Tableau Server 站点中遇到的大多数工作簿都是使用 Tableau Desktop 创建并发布到 Web 的，或者是直接在 Web 上创建的。当 Desktop 不可用时，如果您有 Creator 和 Explorer（可发布）站点角色，则可以将 Tableau 工作簿和 Tableau 打包工作簿直接上载到 Tableau Cloud 或 Tableau Server 站点。

## 将新工作簿上载到 Tableau 站点

若要上载工作簿，请执行以下操作：  

1. 登录到 Tableau Cloud 或 Tableau Server 上的站点。
2. 从主页或“浏览”页面，选择“新建”\>“工作簿上载”。
    
    ![带有用于创建新项目、工作簿或流程，或上载现有工作簿的选项的菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/uploadworkbook.png)
3. 在打开的计算中，执行以下任一操作：
    
    - 选择“选择文件”从您的计算机中选择 .twb 或 .twbx 文件
    - 将文件拖放到对话框的上载区域中。
    
    上载的文件文件不能超过 50 MB。
    
    ![用于上载工作簿的对话框。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/uploadworkbook_dialog.png)
4. 在“名称”字段中，输入工作簿的名称。默认情况下，工作簿将保留文件的名称。
5. 选择将在其中发布工作簿的项目，或者保持不变以将工作簿发布到“默认”项目。
    
    **注意**：如果项目已包含同名工作簿，您将看到一条警告。您可以覆盖现有工作簿，或将“名称”字段更新为其他名称。
6. 或者，添加工作簿说明或选择“将工作表显示为标记”以提供基于标签的导航。
    
    工作表标签的配置方式也会影响权限。当工作簿将工作表显示为标签时，会将工作簿级别权限规则应用于工作表。当工作表未显示为标签时，对工作簿权限所做的任何更改都不会应用于单独的工作表（也称为视图）。必须单独设置视图级别权限。有关详细信息，请参见[权限](https://help.tableau.com/current/server/zh-cn/permissions.htm)主题中的“[设置内容权限](https://help.tableau.com/current/server/zh-cn/permissions.htm#set-permissions)”选项卡。
7. 选择“上载”。

如果工作簿覆盖现有工作簿，请确认您希望覆盖，或选择“取消”以重命名。

9. 成功上载工作簿后，系统将引导您进入工作簿的第一个工作表。

**注意**：上载时会发布工作簿中的每个工作表。若要限制为只发布特定工作表，请使用 Tableau Desktop 进行上载。

## 权限和数据源连接

为了要上载工作簿，您必须具有发布到站点和项目的权限。

如果工作簿使用需要密码的嵌入式数据源，则可以在发布工作簿后嵌入凭据。

若要在上载和发布工作簿后编辑数据源连接，请执行以下操作：

- 打开工作簿进行编辑，选择“数据源”选项卡，然后选择“编辑连接”。
- 从“数据源”选项卡中，选择“操作”菜单(...)，然后选择“编辑连接”。