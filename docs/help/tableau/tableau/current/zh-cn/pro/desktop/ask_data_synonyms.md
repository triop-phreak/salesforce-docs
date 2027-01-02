---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e9f09ece7f26b4b547a25df0d15be1caf38124fb7f942534430014d4bb881da
title: 为“数据问答”（Ask Data）功能添加同义词
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbec851eb94db756847ebf8d86846bcd9d53ca7e69f30bb0a9cb98903d3cdba2
description: “数据问答”(Ask Data) 功能和指标的重要变化
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 为“数据问答”（Ask Data）功能添加同义词

**“数据问答”(Ask Data) 功能和指标的重要变化**

Tableau 的“数据问答”(Ask Data) 和指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见 [Tableau AI 和 Tableau Pulse 如何重新构想数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-gpt)。

人们可能不会使用数据源中找到的同一术语，因此数据源所有者和 Tableau 管理员可以为特定数据字段名称和值添加同义词。您输入的同义词在整个组织中可用，从而使每个人都能更快更轻松地进行数据分析。

**注意：**您不能使用反映标准分析词（比如“by”或“max”）的同义词。同样，您不能为以下特殊类型的数据创建同义词：集、数据桶、群集、分层结构、合并字段、表计算或经纬度。

## 为特定数据源或镜头添加字段和值同义词

1. 转到[适用于数据源或单独镜头的“数据问答”(Ask Data) 功能选项卡](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm#Changing)。
2. 将光标悬停在左侧的数据源字段上，并单击“编辑字段详细信息”图标（铅笔图标）。
    
    ![字段列表，其中某个值旁边带有编辑图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_synonyms.png)
3. 若要为字段名输入同义词，请使用“同义词”文本框。
4. 若要为字段值输入同义词，请单击左下角的箭头。
    
    ![85 个唯一值已折叠并突出显示的行业字段详细信息窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_value_synonyms_collapsed.png)
    
    然后使用搜索框来查找特定值，并在右侧输入这些值的同义词。
    
    ![行业字段详细信息窗口，其中的 85 个唯一值已展开，显示行业值及其同义词的示例。例如，贷款人和信用合作社显示为银行业的同义词。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_value_synonyms_expanded.png)
    
    **提示：**为了帮助“数据问答”（Ask Data）（Ask Data）功能更好地解释用户的问题，请为字段值建立唯一而简短的同义词。

## 为多个数据源添加同义词

当字段或值在整个组织中具有类似的用法时，使用数据角色跨多个数据源应用相同的同义词。举例来说，如果每个子公司对业务部门使用相同的名称，或者产品线具有一组一致的子产品，则数据角色是很好的选择。

对同义词使用数据角色可以节省大量时间，因为您可以在 Tableau Cloud 或 Tableau Server 中集中管理它们。从“数据问答”（Ask Data）功能中，您可以发布新的数据角色，并应用在“数据问答”（Ask Data）功能或 [Tableau Prep](https://help.tableau.com/current/prep/zh-cn/prep_validate_data.htm) 中创建的现有数据角色。

### 将同义词发布到新的数据角色

1. 按照用于为特定数据源[字段名称和值同义词](#Add)的步骤进行操作。
2. 从“数据角色”菜单中，选择“发布数据角色”。
3. 输入角色的名称，然后单击“发布”。

### 应用现有数据角色中的同义词

**注意：**应用现有数据角色时，只能选择您有权访问的角色。

1. 转到[适用于数据源或单独镜头的“数据问答”(Ask Data) 功能选项卡](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm#Changing)。
2. 将光标悬停在左侧的数据字段上，并单击“编辑字段详细信息”图标（铅笔图标）。
    
    ![字段列表，其中某个值旁边带有编辑图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_synonyms.png)
3. 从“数据角色”菜单中，选择“应用数据角色”。
4. 输入搜索词以缩小角色列表。然后从列表中选择一个角色，并单击“应用”。  
    
    角色的同义词显示为灰色，但您可以在[数据角色的中心页面上编辑它们](#Edit)。
    
    ![显示“行业”同义词的字段详细信息窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_role_synonyms.png)
    
    必须在数据角色页面上编辑灰显的同义词。在此示例中，“Area”（区域）来自数据角色，而“Vertical”（垂直）特定于当前数据源。

### 更改或移除应用的数据角色

**注意：**您不能更改地理字段（比如国家/地区、州/省/市/自治区 、省或城市）的内置数据角色。

1. 转到[适用于数据源或单独镜头的“数据问答”(Ask Data) 功能选项卡](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm#Changing)。
2. 将光标悬停在左侧的数据源字段上，并单击“编辑字段详细信息”图标![铅笔图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_edit_pencil.png)。
3. 单击当前应用的数据角色的名称，然后选择“应用其他数据角色”或“移除数据角色”。
    
    ![显示“行业”字段的数据角色详细信息的窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_role_menu.png)

### 编辑数据角色的字段名或值同义词

1. 转到[适用于数据源或单独镜头的“数据问答”(Ask Data) 功能选项卡](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm#Changing)。
2. 将光标悬停在左侧的数据源字段上，并单击“编辑字段详细信息”图标![铅笔图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_edit_pencil.png)。
3. 单击当前应用的数据角色的名称，然后选择“查看数据角色”。
4. 在数据角色的中心页面上，执行以下操作：
    - 若要编辑字段名的同义词，请单击顶部的“同义词”部分。然后在文本框中添加或移除同义词，并单击“保存”。
        
        ![带有编辑图标的同义词 UI。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_role_browser.png)
    - 若要编辑字段值的同义词，请单击“值”旁边的铅笔图标。
        
        ![数据角色值的编辑图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_role_value_pencil.png)
        
        然后在“同义词”列中编辑值，并单击“保存”。对于具有长值列表的字段，请使用右侧的搜索框来缩小范围。
        
        ![列出值及其同义词的表。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ask_data_role_value_edit.png)