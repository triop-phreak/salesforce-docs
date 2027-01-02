---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6e7a046ceb0e4167ddb6143bf93b8c4c29c81555936e88b650219dcceba9299
title: 多维数据集数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14538407bf0bb918987f30ea9b56dd6dccb7822cbaace8575ff690a204c7a318
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[跳转到主要内容](#main-content)

# 多维数据集数据源

多维数据集（多维）数据源的某些特征使其在 Tableau 中独一无二。

多维数据集数据源不支持直通连接。这意味着在发布多维数据集数据源后，您不能使用该数据源从 Tableau Server 建立连接。这还意味着您不能在 Tableau Server 中使用该数据源创建工作簿。

通过将多维数据集数据源发布到 Tableau Server，您可以将该数据源存储在服务器上。但是，要使用该数据源，您必须将其下载到 Tableau Desktop 并在本地使用它。要下载已发布的数据源，您需要：

- 该数据源的“下载/另存为”权限。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#permissioncapabilities)。
- 运行 Tableau Desktop 的计算机上安装了正确的驱动程序并打开了相应端口。

有关将多维数据集数据源与 Tableau Desktop 结合使用的信息，请参见[多维数据集数据源](https://help.tableau.com/current/pro/desktop/zh-cn/cubes.htm)。