---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb6d8c41422e469b87efbc1dd57b9fc500124fa11056552c2fe8d0048f27bf7e
title: 添加项目图像
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3ecb1e728781b140d525002b02cb6b9c44a9172d18f31c16ee626dc199a6828
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[跳转到主要内容](#main-content)

# 添加项目图像

为了帮助在 Tableau Server 上区分您管理的项目（并帮助您的用户找到它们），您可以添加出现在缩略图中的图像。您的图像必须满足以下要求：

- 必须可以使用 HTTPS 协议访问图像。不支持共享网络目录和相关协议（UNC、SMB、AFP、NFS 等）。Google Chrome 不支持项目图像的 HTTP 协议。
- 访问项目的所有用户至少必须具有目标图像的“只读”权限。
- 图像必须是常见的 Internet 格式：.jpg、png 或 gif。

![“自定义探索”页面，其中项目分为“IT”、“开发”、“客户解决方案”和“统计”。](/tableau/current/zh-cn/server-linux/zh-cn/Img/custom_projectimage.png)

## 设置项目图像

1. 登录到 Tableau Server 上的站点。在您有权访问的“顶层项目”列表中，选择或导航到想要更新的项目。在此示例中，我们将向 Statistics 项目文件夹中添加一个图像。
    
    如果您不确定在何处查找子项目，请使用“浏览”下拉列表并选择“所有项目”。
2. 单击“详细信息”图标 (i) 打开“项目详细信息”对话框，然后单击“编辑”。
    
    ![项目详细信息页面，显示所有者、创建日期以及编辑、更改所有者和删除项目的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/custom_projectimage_2.png)
3. 在“关于”字段中，您可以输入项目说明（可选），例如“Global and US statistics”（全球和美国统计数据）。在项目说明的结尾，使用以下语法添加图像的 URL：
    
    `!http://www.example.com/image.png!`
    
    ![项目详细信息页面，显示全球和美国的统计数据，并提供项目详细信息和编辑选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/custom_projectimage_3.png)
    
    选择“显示格式设置提示”以查看可以如何设置说明文本的格式。
    
    **注意：**无法调整项目说明中嵌入的图像的大小或位置。建议大小为（300 x 184 像素）。非 300 x 184 像素的图像可能会被拉伸、缩小或裁剪以适应缩略图的宽度。此外，必须在项目说明结尾添加图像，并将其括在 **!** （感叹号）中，否则图像将不会显示为缩略图。
4. 单击“保存”。
    
    ![“自定义探索”页面，其中项目分为“IT”、“开发”、“客户解决方案”和“统计”。](/tableau/current/zh-cn/server-linux/zh-cn/Img/custom_projectimage_4.png)