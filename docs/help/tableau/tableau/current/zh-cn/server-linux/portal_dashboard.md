---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f96862d134baf7130229c1ff631bcd2b573c6c40b84b5deba51ee2dc569d4469
title: 基于仪表板的自定义门户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a35ac5af63efcbc6323db777b9ff167866cde735bf8def38371755206f3aa5d
description: Build a dashboard-based custom portal to create a branded content experience.
---
[跳转到主要内容](#main-content)

# 基于仪表板的自定义门户

**注意：** 本概述的灵感来源于 Tableau 传道大使 Mark Jackson 的作品。有关相关过程的详细信息，请[查阅 Mark 的博客](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html)。

[标准 Tableau Cloud 或 Tableau Server 界面](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)对许多组织而言都很适合，但如果您想要创建带有公司品牌的体验，但没有 API 开发人员技能，请考虑基于 Tableau 仪表板创建一个自定义门户。利用自定义门户，您可以特定部门或工作角色的相关内容进行组织，甚至能够包含可帮助用户与数据更全面交互的培训。随着 Tableau 内容量的增长，自定义门户可将用户直接引导到其所需的数据，同时使他们能够立即访问相关的视图和 Tableau Server 搜索，从而能更轻松地进一步加以探索。

## 画出门户设计草图

从 Tableau 外部开始，在纸张或线框图应用程序中画出草图。考虑组织的结构，以及适用于每组用户的 Tableau 视图数。您是否只需要直接指向内容的一层导航？或者，您是否可能需要先创建为单独的用户组或报告类型提供导航链接的主页面，然后再创建包含相关仪表板和视图的第二层页面？

![该图表说明了医务人员、设施及其相关数据之间的相互联系。](/tableau/current/zh-cn/server-linux/zh-cn/Img/portal_sketch.png)

在获得主要利益相干方和数据使用者的认可后，您即可进入下一阶段。

## 收集徽标和导航元素的图像

在细化初始版面设计时开始考虑图像事宜，然后从美工图案或许可品牌图形库中收集，或者在像 Photoshop 或 SnagIt 这样的应用程序中从头开始创建图像。如果打算创建常用图表类型的导航缩略图，PowerPoint 也可能是一个很好的来源。

![健康群体门户徽标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/portal_logo.png)

## 设置文本、图像和选定工作表在仪表板上的布局

创建一个包含门户仪表板的工作簿，使用[平铺布局](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts)能够以可预测性更强的方式实现元素在不同设备上的定位和缩放。然后开始添加文本和图像对象，以及想要在门户最前面突出显示的数据视图的任何工作表。为了细化这些仪表板元素之间的间隔，请插入空白对象并调整其大小。有关详细信息，请参见[创建仪表板](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_create.htm#Add_objects)。

**提示：**对于显示最受欢迎内容或最近创建内容的动态元素，请包括基于[自定义管理视图](https://help.tableau.com/current/server/zh-cn/adminview_postgres.htm)的工作表。

## 将仪表板元素链接到内容

如果门户中有第二层导航，请使用[筛选器动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_filter.htm)从主要导航指向辅助仪表板。若要创建直接打开数据视图的链接，请右键单击图像对象并选择“设置 URL”（在下面的示例中，每个带颜色的箭头和伴随文本都是一个链接到视图 URL 的图像。）您甚至可以指向包含预加载数据源的空视图，从而鼓励用户在 Web 制作工作区中创建新 Tableau 内容。

**提示：**若要添加文本对象超链接，请包括完整的 URL（例如 `http://www.tableau.com`）。

![显示健康群体数据门户的网页，提供探索地理数据和创建自定义视图的能力。](/tableau/current/zh-cn/server-linux/zh-cn/Img/portal_final.png)

## 发布、测试和细化门户

将工作簿发布到服务器，并将仪表板 URL 分发给用户。如同数据分析本身一样，门户设计是一个周期性的过程。现在，您的门户已公开发布，请开始收集用户反馈，以便能够继续改进体验。

**提示：**最后一道工序是隐藏 Tableau 工具栏，使门户具有自定义外观。在仪表板 URL 末尾的问号后，添加 `:embed=y&amp;:toolbar=n`