---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0caac18d5fb05f27af2f78f1d213941076b41db094628f05c930aee8e9aa0509
title: 在动作名称中使用字段和筛选器值
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2df43ae9b1df71168094a5b48e3cabe591e806c7b6415da9c21ca95de3433279
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在动作名称中使用字段和筛选器值

除了在 URL 中使用字段、参数和筛选器值外，还可以使用此信息作为动作名称中的变量。当使用菜单打开动作时，动作的名称出现在上下文菜单中。在名称中使用字段和筛选器变量的用处在于可按照选择的标记执行动作。在显示房地产信息的视图中，可以将一个 URL 动作命名为“显示 <地址> 的卫星图像”。当右键单击（在 Mac 上按住 Control 单击）某个特定标记时，<地址> 标记将替换为与该标记关联的位置值。

1. 在“添加动作”对话框中，开始键入动作的名称。
2. 将光标置于要插入字段或筛选器值的位置。
3. 单击文本框右侧的箭头，选择要添加为变量的字段或筛选器。该字段或筛选器名称将添加在尖括号内。
    
    ![菜单显示 URL 动作的各种选项，其中突出显示“Ship Mode”（装运模式）。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/parameter4.png)
    
    下面是从工具提示菜单运行的操作的已完成示例：
    
    ![带有突出显示超链接的工具提示](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/action_name.png)