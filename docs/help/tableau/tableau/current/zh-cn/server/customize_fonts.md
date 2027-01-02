---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cdb09dedbebcbe43706a546c96f80ead56838667641fc540f9cdc5f2a07fa60
title: 在 Tableau Server 中使用自定义字体
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/zh-cn/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96ed0c3c3c408f96c96aa1e4d38de5efed6764301cf41dafc6efc2675518e576
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[跳转到主要内容](#main-content)

# 在 Tableau Server 中使用自定义字体

您可以将自定义字体与 Tableau Server 配合使用。当您执行此操作时，保证用户具有预期体验的最安全方式就是要牢记以下事项：

\-- 需要在将运行 Tableau Server 的计算机上安装这些字体。在 Windows 服务器上，为所有用户安装字体（选择“为所有用户安装”）。安装字体后，重新启动 Tableau Server 以使用新字体。
- 需要在将连接到 Tableau Server 的任何客户端计算机上安装这些字体。您需要在本地安装字体以便您的浏览器正确显示它们。
- 作为最佳做法，请使用“Web 安全”字体，默认情况下，所有主要浏览器上都安装了这些字体。这样，更有可能会在客户端计算机上正确显示字体。
- 不同浏览器会以不同方式呈现相同字体，所以即使为客户端浏览器安装了自定义字体，在不同浏览器中查看时，该字体看起来也可能有所不同。对于要使用特定间距达到预期效果的注释或标题，这种情况尤其明显。

**注意：**有关在 Windows 中安装字体的详细信息，请参阅 [Microsoft 知识库](https://support.microsoft.com/zh-cn/kb/314960)。