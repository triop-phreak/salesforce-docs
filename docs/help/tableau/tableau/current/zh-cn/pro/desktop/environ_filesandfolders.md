---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51e9fcfb8a34c9aa38770b5cfba9a14721f62f2b3789c34a5cd7065f1ae558e1
title: Tableau 文件类型和文件夹
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68d29e052c5ac2a847a63997ad76f56b424bb8268b9bf7c0cc576f7cfa2b4f53
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Tableau 文件类型和文件夹

可以使用多种不同的 Tableau 专用文件类型来保存工作：工作簿、书签、打包数据文件、数据提取和数据连接文件。下面介绍每种文件类型。若要了解相关详细信息，请参见[保存您的工作](https://help.tableau.com/current/pro/desktop/zh-cn/save_savework.htm)。

- 工作簿 (.twb) – Tableau 工作簿文件具有 .twb 文件扩展名。工作簿中含有一个或多个工作表，以及零个或多个仪表板和故事。
- 书签 (.tbm) – Tableau 书签文件具有 .tbm 文件扩展名。书签包含单个工作表，是快速分享所做工作的简便方式。有关详细信息，请参见[保存书签](https://help.tableau.com/current/pro/desktop/zh-cn/save_savework.htm#Bookmark)。
- 打包工作簿 (.twbx) – Tableau 打包工作簿具有 .twbx 文件扩展名。打包工作簿是一个 zip 文件，包含一个工作簿以及任何支持性本地文件数据和背景图像。这种格式最适合对工作进行打包以便与不能访问原始数据的其他人共享。有关详细信息，请参见[打包工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/save_savework_packagedworkbooks.htm)。
- 数据提取（.hyper） – Tableau 数据提取文件具有 .hyper 扩展名。提取文件是部分或整个数据的一个本地副本，可用于在脱机工作时与他人共享数据以及提高性能。有关详细信息，请参见[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。
- 数据源 (.tds) – Tableau 数据源文件具有 .tds 文件扩展名。数据源文件是用于快速连接到您经常使用的原始数据的快捷方式。数据源文件不包含实际数据，而只包含连接到实际数据所必需的信息以及您在实际数据基础上进行的任何修改，例如更改默认属性、创建计算字段、添加组等。有关详细信息，请参见[保存数据源](https://help.tableau.com/current/pro/desktop/zh-cn/export_connection.htm)。
- 打包数据源 (.tdsx) – Tableau 打包数据源文件具有 .tdsx 文件扩展名。打包数据源是一个 zip 文件，包含上面描述的数据源文件 (.tds) 以及任何本地文件数据，例如数据提取文件 (.hyper)、文本文件、Excel 文件、Access 文件和本地多维数据集文件。可使用此格式创建一个文件，以便与无法访问您计算机上本地存储的原始数据的其他人分享。有关详细信息，请参见[保存数据源](https://help.tableau.com/current/pro/desktop/zh-cn/export_connection.htm)。

这些文件可保存在“我的 Tableau 存储库”目录中的关联文件夹中，该目录是在安装 Tableau 时在“我的文档”文件夹中自动创建的。工作文件也可保存在其他位置，如桌面上或网络目录中。

## 更改存储库位置

如果不使用“我的文档”文件夹中的默认位置，则可为 Tableau 存储库指定一个新位置。例如，如果您需要将数据保存在网络服务器上而不是保存在本地计算机上，则可将 Tableau 指向远程存储库。

1. 选择“文件”\>“存储库位置”。
2. 在“选择存储库”对话框中选择一个新文件夹以作为新的存储库位置。
3. 重新启动 Tableau 以使其使用新存储库。

更改存储库位置并不会移动包含在原始存储库中的文件。相反，Tableau 会创建一个您可在其中存储文件的新存储库。