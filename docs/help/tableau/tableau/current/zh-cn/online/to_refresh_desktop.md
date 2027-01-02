---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4974873ebb6ca5890c0dd77501c09869e47a380a6d95d79ea8241a73f79abef9
title: 从 Tableau Desktop 中刷新已发布数据提取
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98fe287706bd629c57ef8276167ce5290f30dc4b3c72f976070747ebd0bbff8b
description: Refresh published extracts from Tableau Desktop.
---
[跳转到主要内容](#main-content)

# 从 Tableau Desktop 中刷新已发布数据提取

您可以从 Tableau Desktop 中将更新发送到已发布数据提取。此选项最适合于刷新本地网络上维护的数据的数据提取。

1. 在 Tableau Desktop 中，连接到发布到 Tableau Cloud 的数据源，或打开连接到该数据源的工作簿。
    
    若要连接到服务器，请使用地址 **https://online.tableau.com**。
    
    在“数据”窗格中，发布到 Tableau 服务器的数据源在其名称旁边会显示一个 Tableau 图标。
    
    ![服务器上的示例超市数据源。](/tableau/current/zh-cn/online/zh-cn/Img/DataSourceOnServer.png)
2. 选择“数据”\>“Tableau 数据服务器”，然后选择以下选项之一：
    
    - 从源刷新
        
        使用原始数据源中的数据刷新数据提取（完全或增量）。
        
        此命令仅适用于包含与原始数据源的连接的数据提取。如果您直接连接到数据提取文件，然后将其发布，则不包含与原始数据源的连接。
    - 从数据源追加数据
        
        从工作簿中的其他数据源更新数据提取。
    - 从文件追加数据
        
        如果数据提取的原始数据源类型是基于同一文件的数据源或数据提取文件，则从文件内容更新数据提取。

**注意：** 如果看不到“Tableau 数据服务器”选项，则您的数据源可能发布到 Tableau Cloud（此时将不会显示上面的图标）。如果看到“Tableau 数据服务器”选项，但刷新命令不可用，则表示数据源虽然在服务器上但不是数据提取。例如，它是与 Internet 上托管的数据的实时连接。

## 另请参见

Tableau 帮助的[“提取数据”](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#extracting_data.htm)部分中的主题。