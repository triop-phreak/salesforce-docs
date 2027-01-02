---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79a666915279825795b8bb4647c08b503249fa8422ab32574ac4e810cce5aeae
title: 在 Tableau Public 上使用已发布数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5746b00384b15b9d6cecbfd2f139166cf983205202b37bb6cd9339f17fc5c81
description: 若要在 Tableau Public 上创建可视化项，第一步是连接到要可视化的数据。您可以选择连接到文件、使用云中数据的连接器或连接到已发布数据源。有关在 Tableau Public 上连接到数据的详细信息，请参见Creator：连接到 Web 上的数据。
products:
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 在 Tableau Public 上使用已发布数据源

若要在 Tableau Public 上创建可视化项，第一步是连接到要可视化的数据。您可以选择连接到文件、使用云中数据的连接器或连接到已发布数据源。有关在 Tableau Public 上连接到数据的详细信息，请参见[Creator：连接到 Web 上的数据](https://help.tableau.com/current/public/desktop/zh-cn/creator_connect.htm)。

如果连接到文件或使用连接器，则数据提取和连接信息将嵌入在可视化项中。若要为多个可视化项使用同一文件作为数据源，必须为每个可视化项单独上载文件。已发布数据源将数据与可视化项分开，以便多个可视化项可以连接到同一数据源，并且该数据源作为自己的实体进行管理。这意味着，如果已发布的数据源得到更新，这些更改将可供所有连接的可视化项使用。

## 通过已发布数据源创建可视化项

通过连接到已发布数据源，可以轻松地在 Tableau Public 上进行试验。有了已发布数据源，您就无需担心寻找合适的数据并将其整理成适合 Tableau 使用的格式。已发布数据源列在 Tableau Public 网站上，可供您连接。

**注意：**您无法从 Tableau Public Desktop Edition 连接到已发布数据源。

1. 在 Tableau Public 网站上，导航到“[已发布数据源](https://public.tableau.com/app/published-data-sources)”。确保您使用台式计算机访问此页面。您无法在移动设备上创建可视化项。
2. 阅读数据源的描述，找到一个看起来有趣的数据源。
3. 在数据源的“操作”下，选择“创建可视化项”。您将直接进入 Tableau Public Web 制作画布，在那里您可以开始可视化数据。

在使用 Tableau Public Web 制作从头开始创建可视化项时，您也可以连接到已发布数据源。在您创建可视化项时出现的“连接到数据”对话框中，选择“在 Tableau Public 上”以浏览已发布数据源。

## 创建发布的数据源

若要在多个可视化项中重用同一数据源，请创建已发布数据源。将数据源发布到 Tableau Public 时，其他用户也可以基于该数据源创建可视化项。如果您在个人资料中没有看到用于创建已发布数据源的选项，则说明您没有创建已发布数据源的权限。

1. 在您的 Tableau Public 个人资料中，选择“创建”\>“数据源”。
2. 在“连接到数据”对话框中，选择要用于您的数据源的文件或连接器。
3. 在“数据源”选项卡上，将数据拖到画布上，然后配置任何关系或联接。有关配置数据源的信息，请参见[设置数据源](https://help.tableau.com/current/public/desktop/zh-cn/datasource_prepare.htm)。
4. 完成数据配置后，选择“发布为...”
5. 输入您的数据源名称，然后选择“发布”。
6. 添加数据源的描述和标记。对于“描述”，输入有关数据源包含的内容、数据的来源或其他详情的信息。描述可帮助其他用户决定是否使用该数据源。对于“标记”，输入单个标记以对数据源进行分类。

您将进入个人资料上的“数据源”选项卡。从“操作”列中，您可以编辑数据源。

## 编辑或删除已发布数据源

您已发布的数据源列在您的 Tableau Public 个人资料中。发布数据源后，您可以使用“操作”列中的选项编辑元数据或数据源本身。您对已发布数据源所做的任何更改都将反映在连接到该数据源的所有可视化项中。如果您删除已发布的数据源，并且其他用户已基于该数据源创建了可视化项，则这些可视化项将损坏。

1. 在您的 Tableau Public 个人资料中，选择**“数据源”**选项卡。
2. 在“操作”列中，选择更多操作 (⋮) 菜单。
3. 选择要执行的操作。您可以编辑数据源、重命名数据源、更改数据源标记、编辑数据源描述，以及删除数据源。