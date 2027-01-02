---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ac802d49307996ef8f05f6c5a08ba6e7a451e3117a796a256c3baf53e522297
title: 创建高级突出显示动作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e05e739994714339f4b4e1d4656182a2ded206494e328382f1b25126f2d119ea
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建高级突出显示动作

您可以使用“动作”对话框定义更高级的突出显示动作。在该对话框中，可指定源和目标工作表以及要用于突出显示的字段。按照以下步骤创建突出显示动作。

1. 在工作表上，选择“工作表”>“动作”。从仪表板上选择“仪表板”>“动作”。
2. 在“动作”对话框中，单击“添加动作”按钮，然后选择“突出显示”。
    
    ![添加荧光笔动作的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction4.png)
3. 为动作命名以在“动作”对话框中标识它。尝试使名称具有说明性，例如，_Highlight Products Shipped by Delivery Truck_。您可以从下拉列表中选择变量并在名称中使用它们。然后根据所选字段的值填写它们。
4. 使用下拉列表选择源工作表或数据源。如果选择数据源或仪表板工作表，可进一步选择其中的单个工作表。
    
    ![对话框显示用于添加突出显示动作的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction6.png)
5. 选择想要触发动作的方式。可从以下选项中选择：
    
    - 悬停 - 通过将光标放置在视图的标记上运行动作。此选项适合在仪表板中突出显示和筛选动作。
    - 选择 - 通过单击视图中的标记运行动作。此选项适合所有类型的动作。
    - 菜单 - 右键单击（在 Mac 上按住 Control 单击）视图中选定的标记，然后在上下文菜单中选择一个选项。此选项适合筛选和 URL 动作。
6. 选择目标工作表。如果选择仪表板，可进一步选择仪表板中的单个工作表。
    
    ![可供突出显示的目标表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction8.png)
7. 选择要突出显示的字段。从以下选项中选择：
    
    - 所有字段 - 突出显示目标工作表中与源工作表中所选标记匹配的标记。确定匹配时，会比较所有字段。
    - 日期和时间 - 突出显示目标工作表中日期和时间与源工作表中所选标记匹配的标记。源工作表和目标工作表各自只能有一个日期字段，不过，日期字段可以具有不同的名称。
    - 选定的字段 - 根据选定的字段突出显示目标工作表中的标记。举例来说，如果用“Ship Mode”（装运模式）字段突出显示，则会执行以下动作：突出显示目标工作表中装运模式与源工作表中所选标记相同的所有标记。
8. 完成后，单击“确定”两次，关闭对话框并返回视图。

## 另请参见

[突出显示动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight.htm)

[在上下文中突出显示数据点](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_highlighter.htm)