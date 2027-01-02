---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b35c1b4484abde2f0377fc7f0fdfecef4dc23c57f04f6d963912c766c4f4296
title: 在个人空间中创建和编辑私有内容
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b97acc308ec5ba4d75a857a3520b6d4a92b54dbc482a711a83214cae216d4e1
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[跳转到主要内容](#main-content)

# 在个人空间中创建和编辑私有内容

个人空间是所有 Explorer 和 Creator 在 Tableau 站点中工作时用于将内容保存在其中的私有位置。个人空间中保存的内容无法与其他用户共享，但可以在您准备好让其他人看到时将其移动到项目中。在个人空间中，您可以创建新工作簿，或将工作簿作为单独的副本保存到个人空间。您还可以将您拥有的现有内容移动到个人空间进行编辑，然后再将其移回项目。Explorer 可以下载个人空间中的工作簿，包括工作簿中包含的所有数据。数据源和流程无法保存到您的个人空间。

## 个人空间中的隐私

保存到您个人空间的内容仅对您和站点管理员可见。站点管理员无法直接访问任何用户的个人空间或编辑其他人的个人空间中的内容，但他们可以查看和管理个人空间工作簿。个人空间工作簿出现在管理员搜索结果中，并作为“浏览”页面上的工作簿位置。此外，当工作簿位于个人空间中时，权限菜单不可用，因为该工作簿是私有的。

### Tableau Catalog 和个人空间

从 2019.3 开始，Tableau Catalog 随 Tableau Server 和 Tableau Cloud 中的 Data Management 一起提供。有关详细信息，请参见 Tableau Server 或 Tableau Cloud 帮助中的“关于 Tableau Catalog”。

在您的工作环境中启用 Tableau Catalog 后，有关您保存在个人空间中的工作簿的信息将由 Catalog 编制索引。这些工作簿包含在世系计数中，但是，只有您可以看到这些工作簿。此外，浏览世系工具的用户会看到所需的权限，而不是您个人空间中有关工作簿的信息。

### 协作工具

当工作簿在个人空间中时，某些功能会被禁用，其中包括共享、指标、评论、通知和订阅。您的现有通知和您的订阅将继续运行，但其他人的通知和订阅将失败，因为内容现在是私有的。无法在个人空间中创建指标，但如果将连接的工作簿移动到那里，指标将继续工作。(Tableau Cloud 的旧指标功能已于 2024 年 2 月停用，并将在 Tableau Server 版本 2024.2 中停用。有关详细信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。)

当工作簿移动或保存到另一个位置时，这些限制将被移除。举例来说，如果工作簿包含评论并移至个人空间，则现有评论注将被隐藏。当工作簿移动到另一个位置时，评论会恢复。

### 个人空间中的数据提取刷新

为了限制资源消耗，现有数据提取刷新会继续运行（如果已计划），但当工作簿位于个人空间中时，无法计划新的数据提取刷新。

## 在个人空间中查找内容

您可以从左侧导航菜单访问个人空间，以查看您的所有个人空间内容或创建新工作簿，并且可以在站点上的任何位置创建或编辑工作簿时保存到个人空间。

![Tableau Cloud 中的“个人空间”选项卡。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ps-navigation.png)

![将工作簿发布到您的个人空间的路径。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ps-save.png)

当选择“所有工作簿”时，您还可以从“浏览”页面查看个人空间中的工作簿，并且可以筛选到个人空间内容。

![Tableau Cloud 的“探索”选项卡下拉菜单，其中包含工作簿和项目列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ps-explore.png)

## 将工作簿发布到个人空间

个人空间的工作方式与私有项目非常相似，您可以从 Tableau Cloud、Tableau Server 或 Tableau Desktop 中发布新的或现有的工作簿。  

如果启用了个人空间，则无论在哪个项目中创建新工作簿，草稿都会自动保存在个人空间中。

如果_未_启用个人空间，则新工作簿的草稿将保存在项目中。但是，如果在顶级项目中创建了新工作簿，则草稿不会保存在任何地方。

### 将工作簿发布到 Tableau Server 或 Tableau Cloud 上的个人空间

1. 在工作簿打开的情况下，选择“文件”\>“发布为”。
2. 在“位置”下，选择“个人空间”。
    
    ![将工作簿发布到您的个人空间的路径。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ps-save.png)

**注意：**Explorer 只能将工作簿保存到个人空间，并且可能看不到位置选择对话框。

### 从 Tableau Desktop 将工作簿发布到个人空间

从 2023.1 开始，您可以将工作簿从 Tableau Desktop 发布到个人空间。

1. 在 Tableau Desktop 中打开要发布的工作簿后，选择“服务器”\>“发布工作簿”。
2. 在“项目”下，选择“个人空间”。
3. 在“数据源”下，选择“编辑”。
4. 在“发布类型”下的“管理数据源”弹出窗口中，为所有数据源选择“嵌入工作簿”。从 Tableau Desktop 发布时必须嵌入数据源，因为您无法将数据源单独发布到个人空间。
5. 像往常一样填写其余的发布选项。有关详细信息，请参见[“用于发布工作簿的全面步骤”](https://help.tableau.com/current/pro/desktop/zh-cn/publish_workbooks_howto.htm)。

## 将工作簿移至个人空间

如果您是工作簿的所有者并且您的个人空间中有空间，则可以将现有工作簿移至个人空间。个人空间存储限制由管理员设置。

若要将工作簿移至个人空间，请执行以下操作：

- 选择一个工作簿，然后单击“操作”下拉菜单。
- 选择“移动”。
- 在“位置”下，选择“个人空间”。

**注意：**Explorer 只能将工作簿保存到个人空间并且可能看不到“移动”操作或位置选择对话框。

有关详细信息，请参见“管理 Web 内容”帮助主题中的[执行操作](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#perform-actions)。

当您将现有工作簿或数据源移至个人空间时，共享、通知和订阅等工具将被隐藏。现有数据提取刷新会继续运行（如果已计划），但用户无法在其个人空间内计划新的数据提取刷新。

现有订阅和通知也会继续，但无法从个人空间编辑，如果其他用户是收件人，则会失败。现有已连接指标将继续刷新，但其他用户将看不到连接的视图。

## 从个人空间移动工作簿

当您将工作簿移出个人空间时，共享、通知和订阅等协作工具将变得可见，并且所有现有评论都会重新出现。