---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b941e42f29282a8d606d8fed147cd04baaae0c9a5ae6d92b83f58eb527accfb5
title: 通过将数据分组来纠正数据错误或合并维度成员
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-cn/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3044b68cb5a73a40eb9346cc5602a5e8f875ac45565a2cc9c528a00c0f1ddaa7
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 通过将数据分组来纠正数据错误或合并维度成员

如果使用组来纠正数据错误（例如，合并“CA” 和California”）或合并维度成员（例如，合并“East" 和West" 区域），则最简单的方式是在视图中选择标题。

1. 按住键盘上的 Ctrl 或 Shift 键以同时选择视图中的多个标题。在 Mac 上，按住 Command 键。
2. 若要创建组，请执行以下操作之一：
    
    - 在 Tableau Desktop 上，单击工具栏上的“组”按钮 ![一个回形针附件图标和一个上下文菜单图标。](/tableau/next/zh-cn/pro/desktop/zh-cn/Img/ad-hoc1.png)，右键单击并选择“组”，或单击工具提示上的“组”图标。
    - 在 Tableau Server 或 Tableau Cloud 上，单击工具提示上的“组” 图标。
    
    ![具有两行三列的条形图。第一列标记为“Sub-Category”（子类），包含以下值：“Accessories”（配件）、“Appliances”（电器）、“Art”（艺术品）、“Binders”（活页夹）。](/tableau/next/zh-cn/pro/desktop/zh-cn/Img/ad-hoc2.png)

所选的成员将合并为一个成员。在此示例中，视图现在将所有活页夹、信封和扣件的 SUM(Sales) 显示为单一标记。默认值是使用合并的成员名称自动构造的。“行”或“列”功能区上的维度将替换为新的分组字段。

![具有两列的条形图。第一列标记为“Sub-Category”（子类），包含产品的子类。第二列标记为“Sales”（销售额），包含每个子类的销售额总和。](/tableau/next/zh-cn/pro/desktop/zh-cn/Img/ad-hoc3.png)