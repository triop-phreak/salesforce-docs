---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01236a594a84f657c11e5c3e5199b303b817fbc7af1d118bc448017d3521de9d
title: 快速开始：标靶图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a0ff12d022cbb04432b132825bd85b100e05f994075ae9872fb4ca03e3dae71
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 构建标靶图

标靶图是一种特殊形式的条形图，用于替代仪表板的仪器和仪表。靶心图在比较主度量与一个或多个其他度量的性能时十分有用。它由一个形成条形的度量和一个以带有分布带的参考线表示的第二个度量组成。有关如何构建或阅读标靶图的详细信息，请参见 Tableau 网站上的[标靶图](https://www.tableau.com/zh-cn/chart/what-is-bullet-graph)。下面是一个简单的图表，显示了入境旅游与出境旅游的对比情况。

标靶图的基本组件如下所示：

- **标记类型**：条形（或自动）
- **“列”功能区**：第一个度量
- **“行”功能区**：维度
- **详细信息**和**带分布带的参考线**：第二个度量

按照以下步骤创建标靶图：

1. 连接到 World Indicators 数据源。
2. 导航到新工作表。
3. 在**“数据”**窗格的**“Development”（发展）**文件夹中，多选字段“Tourism Inbound”（入境旅游）和“Tourism Outbound”（出境旅游）（按住 Shift 键可选择多个字段）。
4. 在工具栏的右上角，选择“智能显示”。
5. 在“智能显示”中选择**“标靶图”**。
6. 再次单击“智能显示”将其关闭。
7. 从“**数据**”窗格中，将“Region”（区域）拖到“行”功能区。
    
    图表将更新为如下所示：
    
    ![带有标靶图的可视化项，表示按区域划分的入境旅游情况。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bullet_graph2.png)

### 检查您的工作！查看下面的步骤 3 - 7：

![在 Tableau 中创建标靶图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bullet_graph1.gif)

注意：在 Tableau 2020.2 及更高版本中，“数据”窗格不再将维度和度量显示为标签。字段按表或文件夹列出。

### 交换参考线字段

有时您可能需要交换参考线字段。例如，入境旅游显示为参考分布，而不是条形。

要交换两个度量，请右键单击（在 Mac 上按住 control 键单击）轴并选择“交换参考线字段”。

![标靶图上下文菜单，其中突出显示了“交换参考线字段”选项](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bulletgraph3_qs.png)

### 编辑分布

右键单击（在 Mac 上按住 control 键单击）视图中的轴并选择“编辑参考线”，然后选择要修改的参考线之一。

![编辑参考线、区间或参考框对话框，选择计算值选项，显示设置了平均预算销售额的百分比为 60% 和 80%。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bulletgraph4_qs.png)