---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d8e525ff77522d2d2eab615c9ec9ad68edc54325a29ca63745ebed46785d188
title: 简化您的工作簿
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/wbo_streamline.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/wbo_streamline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8bd4725fb12cbfcd157e77cee40197a4cef88bde1275b2ea24ab3c8ec3956a9
description: Streamline your workbook to improve performance by reducing complexity.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 简化您的工作簿

## 移除可移除的内容

深思熟虑地降低复杂性是良好性能的关键。影响较小的起点是移除未使用的元素。

### 工作簿

- **删除工作表**：右键单击沿工作簿底部排列的工作表标签，并选择“删除”。
- **隐藏工作表**：右键单击沿工作簿底部排列的工作表标签，然后选择“隐藏”。

### 工作表

- **移除参数、集、组**：右键单击“数据”窗格中的项并选择“删除”。
- **删除计算**：右键单击“数据”窗格中的计算并选择“删除”。
- **移除筛选器**：在筛选器功能区上右键单击字段，并选择“移除”。请注意，移除除快速筛选器界面（打开筛选器菜单并选择“隐藏卡”）不会删除筛选器本身。

### 仪表板

- **移除布局容器**：打开“布局”窗格并展开项分层结构。右键单击每个布局容器（平铺、水平或垂直）并选择“移除容器”。
- **移除筛选器或图例**：选择筛选器或图例并打开下拉菜单，并选择“从仪表板中移除”。
- **移除设备布局**：在“仪表板”窗格中，打开设备布局菜单并选择“删除布局”。

### 数据源

- **关闭数据源**：右键单击“数据”窗格顶部的数据源名称，并选择“关闭”。
- **隐藏未使用的字段**：打开“数据”窗格顶部的下拉菜单，并选择“隐藏所有未使用的字段”。
- **使用数据源筛选器**：右键单击“数据”窗格顶部的数据源名称，并选择“编辑数据源筛选器”>“添加”
- **配置数据提取**：右键单击“数据”窗格顶部的数据源名称，并选择“提取数据”。在对话框中，您可以：
    - 使用数据提取筛选器来限制将多少数据拉入数据提取
    - 聚合可见维度的数据以减少不必要的粒度
    - 隐藏所有未使用的字段以从数据提取中删除它们

### 分解工作簿

如果一个工作簿包含用于不同分析目的的多个工作表或仪表板，请考虑将其拆分为多个工作簿，每个工作簿都有更有针对性的用途。

- **选项 1：**保存工作簿的副本，并从每个副本中删除不必要的工作表、仪表板和数据源。请参见上文了解一些示例。
- **选项 2：**将特定工作表复制到新工作簿中。这可能更有效，因为将仪表板复制到新工作簿中只会保留该仪表板所需的内容。但是，并非所有格式设置选项都会被传输。有关详细信息，请参见[复制工作表和数据源](https://help.tableau.com/current/pro/desktop/zh-cn/copy_b_wkbks.htm)。

## 一般建议

这些建议来自白皮书[设计高效生产工作簿](https://www.tableau.com/zh-cn/learn/whitepapers/designing-efficient-workbooks)。

- 通过添加数据源筛选器、删除不必要的列或聚合到适当的级别来**限制数据**。
- **数据提取可解决许多问题**。从实时连接更改为数据提取将使大多数工作簿运行得更快。如果您没有运行数据提取，那么这就是第一个着手之外，即使只是作为排除其他数据问题的测试。
- **简单就是快速**。
- **将复杂性转移到数据层**。
- 使用数据提取
- 使用固定的仪表板大小
- 升级到 Tableau 的最新版本
- 限制数据。数据量是影响性能的最重要因素。