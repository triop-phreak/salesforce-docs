---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b44c20a3714f670705087989cbf2354d604e5478cb72d9c005fa92afddcaf264
title: “数据解释”功能中分析的字段
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 075501e23bc186d1d059f13d818f3eb5b2af52a2b30b256a0326d71be90d032c
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# “数据解释”功能中分析的字段

“数据解释”功能在仪表板或工作表上运行统计分析，以查找属于异常值的标记，或者特别在您选择的标记上执行。分析还会考虑当前视图中未显示的数据源中可能相关的数据点。

“数据解释”功能可能不会在分析中包括数据源中的每一列。在许多情况下，将自动从分析中排除某些类型的字段。有关详细信息，请参见[默认情况下排除的字段](#DefaultExcFields)。

![“数据解释”功能视图已分析字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_viewfields.gif)

**注意**：具有超过 500 个唯一值的维度不会被考虑用于分析（除非作者在“数据解释”功能设置中允许）。

所有用户都可以查看有关在当前分析中包括或排除哪些字段的信息。拥有编辑权限的 Creator 和 Explorer 可以编辑“数据解释”功能用于统计分析的字段。

## 查看“数据解释”功能分析的字段

当您展开对标记值有贡献的度量的解释时，“数据指南”窗格底部将显示一个链接，该链接指示分析中考虑的字段数。

![“数据解释”功能详细信息，包含用于查看与较高总和值相关的 23 个字段中的 14 个字段的链接。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_fieldslink.png)

单击链接可查看当前统计分析中包括或排除的字段列表。

当数据源包含超过 1000 个未可视化维度或度量时，您可能会看到一条通知，询问您是否希望“数据解释”功能考虑更多字段。单击“全部解释”以运行包含更多字段的分析。分析可能需要更长时间才能完成。

#### 查看“数据解释”功能用于统计分析的字段

1. [在仪表板、工作表或标记上运行“数据解释”功能](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#RunExD)。
2. 在“数据指南”窗格中的**“对其值有贡献”**下，单击度量名称。  
      
    ![关于所分析标记的“数据解释”功能详细信息，其中突出显示的文本描述了高于预期的行程距离总值 8,800。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_viewfields1.png)
3. 单击窗格底部的_字段数_链接。  
      
    ![关于所分析标记的“数据解释”功能详细信息，其中突出显示的文本为“23 个字段中的 12 个”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_viewfields2.png)

## 更改用于统计分析的字段

具有编辑权限的 Creator 和 Explorer 可以在“数据解释设置”对话框的“字段”选项卡中选择要在统计分析中包括或排除的字段。

![“数据解释设置”窗口，提供有关数据设置的信息，包括字段和数据类型。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_settings.png)

如果数据源包含的维度具有大量的唯一值（最多 500 个），则不会为分析考虑这些字段。

#### 编辑“数据解释”功能用于统计分析的字段

分析字段的设置应用于数据源级别。

1. 编辑视图时在标记上运行“数据解释”功能。
2. 在“数据指南”窗格中，单击该窗格底部的设置图标。或者，单击“已分析字段”视图中的“编辑”按钮（[如何打开已分析字段](#ViewAnalyzed)）。  
      
    ![“已分析字段”窗格上的“编辑”按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_editfields.png)
3. 在“数据解释设置”对话框中，单击“字段”选项卡。
4. 单击字段名称旁边的下拉箭头，选择“自动”或“从不包括”，然后单击“确定”。  
      
    请注意，要包括在分析中的字段必须少于 500 个唯一值。  
      
    ![“数据解释设置”窗口，其中选择了一个度量，并且下拉菜单展开以显示包含或排除该字段的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_excludefield.png)

## 默认情况下排除的字段

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>默认情况下排除的字段</th><th>排除理由</th></tr></thead><tbody><tr><td><p>数据源中有超过 1000 个度量时，排除所有未可视化的度量。</p><p>数据源中有超过 1000 个维度时，排除所有未可视化的维度。</p></td><td><p>为超过 1000 个未可视化的度量或维度计算解释可能需要更长时间的计算时间，有时需要几分钟时间。默认情况下会为初始分析排除这些字段，但您可以选择包括这些字段以进行进一步分析。</p><p>在此情况下，您可能会看到一条通知，询问您是否希望“数据解释”功能考虑更多字段。单击通知链接以获取更多信息。单击<span class="uicontrol">“全部解释”</span>以运行包含更多字段的分析。</p></td></tr><tr><td>使用几何图形、纬度或经度的字段</td><td>几何图形、纬度或经度本身永远不能是解释。将纬度或经度作为解释的原因极有可能是存在虚假的关联，而不是可能的解释。</td></tr><tr><td>具有高基数的维度（成员超过 500 的维度）</td><td><p>高基数维度的计算时间较长。不会考虑将包含超过 500 个唯一值的维度用于分析。</p></td></tr><tr><td>组、数据桶或集</td><td>当前不支持。</td></tr><tr><td>表计算</td><td>当表计算的详细级别与视图不同时，无法对表计算进行分析。</td></tr><tr><td>无法求平均值的未可视化度量</td><td>无法求平均值的未可视化度量包括作为计算字段的度量，其中计算表达式包含聚合（添加到工作表时显示为 AGG() 字段）。</td></tr><tr><td>离散度量和连续维度</td><td>当前不支持。</td></tr><tr><td>隐藏字段</td><td>不可用。</td></tr><tr><td>包含错误的计算字段</td><td>不存在要分析的值。</td></tr></tbody></table>