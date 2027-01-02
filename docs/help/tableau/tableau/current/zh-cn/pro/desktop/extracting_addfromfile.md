---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b82c0e4a6f6128341574861333534d3ae8e7087590888b5befc5965d9de0c98a
title: 向数据提取中添加数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca09b296cc377e1b5273e320b58b04fa3996d783fbafbc76702249ced263fbf3
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 向数据提取中添加数据

可通过两种方式向数据提取添加新数据：从文件或从数据源。但是，若要添加新数据，您必须先连接到数据并创建新数据源，并且文件或数据源中的列必须与数据提取中的列匹配。

## 从文件添加数据

您可以从基于文件的数据源向数据提取添加新数据。当数据提取的文件类型与要添加的数据的文件类型相同时，使用此选项。或者，可以从数据提取 (.hyper) 文件添加数据。例如，您可能有为每天执行的任务而生成的文本文件。要将每天的信息添加到其原始数据源同样为文本文件的数据提取，请使用“从文件追加数据”命令。

1. 在“数据”菜单上，选择数据源，然后选择**“数据提取”**\>“从文件追加数据”。
2. 浏览到包含新数据的文件，然后选择该文件。
    
    **注意：** 默认情况下，使用数据提取的原始数据源的文件格式。若要从 Tableau 数据提取添加数据，请单击文件格式下拉列表，然后选择**“Hyper 数据提取 (\*.hyper)”**。
3. 完成后，单击“确定”。

## 从数据源添加数据

您也可以从另一个已在工作簿中打开的数据源向数据提取添加新数据。当您想要添加的数据源中的数据与提取之前的数据提取数据源匹配时，请使用此选项。例如，您依据包含过去十年数据的 SQL Server 数据库创建了数据提取。但是，该数据的保留版本存储在其他 SQL Server 数据库中。可以使用“从数据源追加数据”命令向数据提取添加新数据。

**注意：** 在向数据提取添加数据之前应在数据源中指定联接或自定义 SQL。

1. 在“数据”菜单上，选择数据源，然后选择“数据提取”\>“从数据源追加数据”。
2. 在对话框中，选择要追加的数据源。
3. 完成后，单击“确定”。

使用任一选项都会将新行添加到数据提取。要查看所添加的行数的摘要，请在“数据”菜单中选择数据源，然后选择“数据提取”\>“历史记录”。

**注意：**刷新此数据提取时，该数据将会替换为原始数据中的数据。