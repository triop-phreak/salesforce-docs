---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a006801dcbb5c6e4e987b1c5001875a483987c882f6dda889fcd661c45b5ecaf
title: 使工作簿与旧版本兼容
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee389af54f8e2c399da13a8b11257454fdc6ce4e823788c4be164c50e2af8c23
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使工作簿与旧版本兼容

您可以降级工作簿，以与使用旧版本的 Tableau 产品的人员共享。

**重要信息：**降级到较旧版本时，将会移除该版本中不可用的任何特性或功能以实现兼容。此外，对于在较新版本中创建、使用旧版本中不可用的函数的任何计算字段，在降级时必须对其进行手动更正或移除。

## 从 Tableau Desktop 导出到较低版本

1. 在 Tableau Desktop 中，选择“文件”\>“导出为版本”，并选择要降级到的版本。（可导出的最低版本是 Tableau Desktop 10.5。）

![显示可用导出版本的“导出为版本”下拉菜单](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/export_as.png)

3. 将工作簿保存到“我的 Tableau 存储库”或所选文件夹。

## 在发布到 Tableau Server 时降级工作簿

如果将较新版本的 Tableau Desktop 和较旧版本的 Tableau Server 结合使用，您可以在选择“服务器”\>“发布工作簿”时降级到较旧的 Tableau Server 版本。将显示一条警告消息，指示发布时工作簿将被降级：

![“将工作簿发布到 Tableau Server”对话框，并显示警告：“服务器运行的版本比您的 Tableau Desktop 副本旧。工作簿将被降级，可能会失去某些功能。所有数据源都必须嵌入工作簿中。”](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/downgrade_workbook.png)

如果稍后在较新版本的 Tableau Desktop 中打开降级的工作簿，您将看到一条类似于如下的消息。您随后可能需要重新添加对工作簿进行降级时移除的功能。

![警告消息：保存工作簿时，工作簿将从版本 10.3 升级到版本 10.4。较早版本的应用程序无法读取升级的文件。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/downgrade_workbook_upgrade.png)

**注意：**在发布期间不会降级数据源。

## 从 Tableau Cloud 或 Tableau Server 中下载较旧版本

如果使用 Tableau Cloud 或 Tableau Server，您可以下载工作簿，以便在较旧版本的 Tableau Desktop 中打开。

1. 若要确定您正在使用的 Tableau Desktop 版本，请从顶部菜单中选择“帮助”\>“关于 Tableau”。
    
    ![选中了“关于 Tableau”的 Tableau Desktop 帮助菜单](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/Desktop_AboutTableau.png)
2. 在 Tableau Server 或 Tableau Cloud 中，打开要下载的视图。
3. 单击“**下载**”按钮，然后单击“**Tableau 工作簿**”。
4. 选择要导入到的版本。（可下载的最低版本是 Tableau Desktop 10.5。）

有关详细信息，请参见[下载视图和工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/export.htm)。

## 其他兼容性资源

在 Tableau 部署指南中，请查看[使工作簿在版本之间兼容](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_compatibility.htm)，详细了解不同版本的 Tableau 产品如何交互。