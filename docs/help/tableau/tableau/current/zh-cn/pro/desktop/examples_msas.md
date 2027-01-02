---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5eb226fe698fddb7ae6313144fa9e6cf18d55c64059b9eb491d1b6bc66eb3e8c
title: Microsoft Analysis Services
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e691e722701fa59a59b4535a9f0b0f2d86979080406c836fbe75a28edf7befae
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Microsoft Analysis Services

本主题描述了 Tableau 如何连接到 Microsoft Analysis Services 数据库和设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 对于远程多维数据集文件：服务器名称或 URL（如果使用 HTTP 连接到服务器）
- 对于本地多维数据集文件：文件名
- 身份验证方法：Windows 身份验证或用户名和密码

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Microsoft SQL Server Analysis Services”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 选择是连接到服务器上的远程多维数据集文件还是连接到本地多维数据集文件。
        
        若要连接到远程多维数据集文件，请选择“服务器”并在文本框中输入服务器的名称。如果要使用 HTTP 连接到服务器，则可输入 URL 作为服务器名称。
        
        若要连接到本地多维数据集文件，请选择“本地多维数据集文件”，并选择“浏览”以导航到计算机上的多维数据集文件。
    2. 选择登录到服务器的方式。指定是使用 Windows 身份验证还是特定用户名和密码。如果该多维数据集由密码保护，而您不在 Kerberos 环境中，则您必须输入用户名和密码。
        
        指定是使用 Windows 身份验证还是特定用户名和密码。
    3. 选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 选择一个数据库。
    3. 从数据库中选择一个多维数据集。
    4. 选择工作表标签以开始分析。

## 不兼容的度量和维度

使用 Microsoft Analysis Services 多维数据集在 Tableau 中构建视图时，您可能会看到某些字段以灰色突出显示，或者您可能会在视图中的字段上看到警告符号，并显示错误消息“此度量与此视图中的一个或多个维度不兼容”。之所以发生此问题，是因为有些度量和维度一同放入视图可能没有什么意义。例如，您可能有一个“销售定额”度量。如果产品没有销售定额，则将该度量放在包含此产品的维度上没有意义。

![“行”窗格中的字段旁边会出现一个警告图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/msas1.png)

Tableau 可将不相关的维度和度量突出显示为灰色，从而帮助您确定可有效同时使用的维度和度量。因此，在上例中，在将“销售定额”放在功能区上时，产品维度将突出显示为灰色。突出显示的维度不会被禁用，仍可以添加到视图中。在将不兼容度量添加到视图时，该度量将标有一个警告符号。有关使用多维数据集的详细信息，请参见[多维数据集数据源](https://help.tableau.com/current/pro/desktop/zh-cn/cubes.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。