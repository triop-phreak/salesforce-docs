---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04321bb846e0f4c421f46a1838301c702d02e717310b9833f9f5a289191c8e51
title: 将视图从 Tableau Desktop 导出到另一个应用程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/save_export_image.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/save_export_image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4826e34b27ce54b9ce3b766686b0da5d329ca10e227610697e4db1e996fda14
description: Export views from Tableau Desktop as images, PowerPoint, or PDF.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 将视图从 Tableau Desktop 导出到另一个应用程序

可通过多个方式将视图和工作簿导出 Tableau Desktop 并导入到演示文稿、报表或网页中。

**注意：**如果您使用的是 Tableau Cloud 或 Tableau Server，请参见[下载视图和工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/export.htm)和[视图的 PNG、PDF 或 CSV 链接](https://help.tableau.com/current/pro/desktop/zh-cn/link_view.htm)。

## 将视图复制为图像

您可以将单独的视图快速复制为图像并将其粘贴到另一个应用程序中，例如 Microsoft Word 或 Excel。如果要在 macOS 上使用 Tableau Desktop，则会将一个 TIFF（标记图像文件格式）图像复制到剪贴板。在 Windows 上，将复制一个 BMP（位图）图像。

1. 选择“工作表”\>“复制”\>“图像”。
2. 在“复制图像”对话框中，选择要包括在图像中的元素。如果视图包含图例，请在“图像选项”下选择图例布局。
3. 单击“复制”。
4. 打开目标应用程序，并从剪贴板粘贴图像。

## 将视图导出为图像文件

若要创建可以重用的图像文件，请导出视图，而不是复制它。您可以在 macOS 或 Windows 上选择 BMP、JPEG、PNG 或 SVG 图像文件格式。但是请注意，SVG 用类似的字体替换 Tableau 字体（Tableau Regular、Tableau Semibold 等）。

1. 选择“工作表”\>“导出”\>“图像”。
2. 在“导出图像”对话框中，选择要包括在图像中的元素。如果视图包含图例，请在“图像选项”下选择图例布局。
3. 单击“保存”。
4. 在“保存图像”对话框中，指定文件位置、名称和格式。然后单击“保存”。

## 导出为 PowerPoint 演示文稿

将工作簿导出到 Microsoft PowerPoint 格式时，所选工作表将成为单独幻灯片上的静态 PNG 图像。如果导出故事工作表，则会将所有故事点导出为单独的幻灯片。当前在 Tableau 中应用的任何筛选器都反映在导出的演示文稿中。

**提示：**若要优化 PowerPoint 的仪表板，请在“仪表板”选项卡上选择“**大小**”>“固定大小”\>“**PowerPoint (1600 x 900)”。**

若要将工作簿导出到 PowerPoint，请执行以下操作：

1. 选择**“文件”**\>**“导出为 PowerPoint”**。
2. 选择要包括在演示文稿中的工作表。（也可以包括隐藏的工作表）。
    
    导出的 PowerPoint 文件反映工作簿的文件名，标题幻灯片会指出工作簿名称和文件生成日期。

**提示**：选择“**文件**”>“**页面设置**”以显示或隐藏单个工作表的标题、视图、图例和说明。（“显示”部分中的这些选项不适用于仪表板。）

## 导出到 PDF

若要创建嵌入 Tableau 字体且基于矢量的文件，请打印为 PDF。使用“文件”\>“页面设置”对话框自定义页面元素的布局后，选择“文件”\>“打印为 PDF”。有关详细说明，请参见[从 Tableau Desktop 打印视图](https://help.tableau.com/current/pro/desktop/zh-cn/printing.htm)。