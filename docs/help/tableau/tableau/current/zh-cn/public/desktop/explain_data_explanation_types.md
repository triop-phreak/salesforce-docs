---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61fe529442d932f8fb3220b04077d30c89570a2c37300a397db375740a1bbfb6
title: “数据解释”功能中的解释类型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/explain_data_explanation_types.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/explain_data_explanation_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df8268c18c244fc2e71dec072563ee7b24b277c119d7b225e4a58a65a8be846f
description: Understand the explanation types Explain Data generates for analyzed marks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# “数据解释”功能中的解释类型

每次您在可视化项或仪表板中选择新标记并运行“数据解释”功能时，Tableau 都会根据该标记和工作簿中的基础数据运行新的统计分析。可能的解释显示在“数据指南”窗格的可展开部分中。有关“数据解释”功能如何分析和评估解释的信息，请参见[“数据解释”功能的工作原理](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_explained.htm)。

## 浏览基础值

此部分列出了每个可以解释的度量（称为_目标度量_）的解释。此处列出的每个解释都描述了与在已分析标记上测试的目标度量值的关系。使用您对数据的真实实际理解来确定“数据解释”功能发现的关系是否有意义且值得探索。

![关于所分析标记的“数据解释”功能详细信息，其中突出显示的文本描述了高于预期的行程距离总值 8,800。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_targetmeasure.png)

在此示例中，“Trip Distance”（行程距离）是目标度量

### 基础特征

这些解释描述了视图中标记的基础记录如何对所解释的度量的聚合值产生影响。标记属性可以包括[极端值](#MA-Extreme)、[Null 值](#MA-Null)、[记录数](#MA-NR)或标记的[平均值](#MA-AVG)。

**注意**：有关解释中常用术语的定义，请参见[解释中的术语和概念](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#TermsToKnow "链接到解释中使用的 Tableau 术语和概念的定义。")。

#### 极端值

此解释类型指示一个或多个记录的值是否明显高于或低于大多数记录。如果模型支持该解释，则表明极端值正在影响已分析标记的目标度量。

当标记具有极端值时，并不自动意味着它具有离群值或者您应将这些记录从视图中排除。怎样选择由您根据分析自行决定。解释只是指出标记中一个极端值。例如，它可能会显示记录中一个输入错误的值，即一根香蕉的成本为 10 美元，而不是 10 美分。或者，它可能会显示一名特定销售人员在某个季度的表现特别出色。

**注意**：此解释必须由作者启用才能在已发布工作簿的查看模式下可见。有关详细信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm)。

<table style="border-left-style: none;border-left-width: 6px;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>此解释显示：</b></p><ul><li>已分析标记中的基础记录数。</li><li>对目标度量值产生影响的一个或多个极端值。</li><li>标记中值的分布。</li><li>与每个分布值对应的记录详细信息。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在图表中的圆上以查看其对应的值。</li><li>选择详细信息列表下方的向左或向右箭头可滚动查看记录详细信息。</li><li>如果可用，选择<b>“查看完整数据”</b>，然后选择<b>“完整数据”</b>选项卡以查看表中的所有记录。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p style="font-weight: bold;">分析的后续步骤：</p><ul><li style="font-weight: normal;">如果记录数较少，请检查这些值与极端值的比较。</li><li style="font-weight: normal;">如果极端值明显高于或低于其他记录值，则排除它并考虑它如何改变已分析标记的值。</li><li style="font-weight: normal;">在考虑有和没有极端值的数据时，以此为契机，应用您对数据的实践知识。<br><br></li></ul></td><td>&nbsp;</td><td><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_ev_dist.gif" alt="在此示例中，租用 463 小时的单个极端值导致总租用时间的总和高于预期的 613 小时。"></p><p>在此示例中，租用 463 小时的单个极端值导致总租用时间的总和高于预期的 613 小时。</p><p>造成如此高值的一个可能原因是，有人在归还自行车时忘记将自行车停靠。在这种情况下，作者可能希望排除此值以供将来分析。</p><p>&nbsp;</p></td></tr><tr><td><h5>可视化差异</h5><p><b>本节显示：</b></p><ul><li>排除极端值后，已分析标记值如何变化。</li></ul><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><b>探索选项：</b></p><ul><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li><li>探索有和没有极端值（或多个极端值）的差异。</li><li>作者可以将视图作为新工作表打开，并应用筛选器以排除极端值。</li></ul><p style="font-weight: bold;">分析的后续步骤：</p><ul><li>如果极端值明显高于或低于其他记录值，则排除它并查看它如何改变已分析标记的值。</li><li>在考虑有和没有极端值的数据时，以此为契机，应用您对数据的实践知识。</li></ul></td><td>&nbsp;</td><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_ev_vizthediff.png" alt="使用地图快照和说明性文本显示差异标题，说明当排除极值时，值将从 619.3 变为 155.5。"><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_ev_vizthediff.gif" alt="在此示例中，当排除极端值 483 时，与视图中的其他标记相比，已分析标记不再高。"></p><p>在此示例中，当排除极端值 483 时，与视图中的其他标记相比，已分析标记不再高。其他标记现在会很突出。作者可能想要探索其他标记，以考虑为什么这些其他地点的自行车租赁时间更长。</p></td></tr></tbody></table>

#### Null 值

Null 值解释类型指出标记中缺失数据量高于预期的情况。它指示为 null 的目标度量值的比例，以及 null 值可能如何影响该度量的聚合值。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>此解释显示：</b></p><ul><li>已分析标记（蓝色圆圈）的目标度量中为 null 的值的百分比。</li></ul><p><b>探索选项：</b></p><ul><li>在散点图中将鼠标悬停每个圆圈上可查看其详细信息。</li><li>滚动查看更多图表。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p style="font-weight: bold;">分析的后续步骤：</p><ul><li>可选择排除标记中的 null 值以进行进一步分析。</li></ul></td><td>&nbsp;</td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explain_data_nullvalues.png" alt="带有“数据解释”功能文本的散点图，解释 null 值的百分比可能对平均值有影响。"></p><p>在此示例中，目标度量中的 null 值百分比显示为蓝色圆圈。</p></td></tr></tbody></table>

#### 记录数

这种解释类型描述了基础记录的计数何时与总和相关。分析发现标记中聚合的记录数与标记的实际值之间存在关系。

虽然这看起来很明显，但这种解释类型可帮助您探索标记的值是否受到其记录中值的大小的影响，或者仅仅是因为已分析标记中的记录数而受到影响。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>此解释显示：</b></p><ul><li>已分析标记（深蓝色条形）的目标度量中的记录数。</li><li>源可视化项中其他标记（浅蓝色条形）的目标度量中的记录数。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在每个条形上可查看其详细信息。</li><li>滚动查看更多图表。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p style="font-weight: bold;">分析的后续步骤：</p><ul><li>比较记录的单个值是低还是高，或者已分析标记中的记录数是低还是高。</li><li>作者，如果您对大量记录感到惊讶，您可能需要对数据进行标准化。</li></ul></td><td>&nbsp;</td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_nr.png" alt="散点图显示了次数和行程距离总和之间的关系，其中“数据解释”功能文本解释道，由于 8 月份的记录数量较多，因此行程距离总和可能较高。"></p><p>在此示例中，针对“Ride Month”（骑行月）的每个值列出了“Trip Distance”（行程距离）的记录数，这是原始可视化项中的一个维度。八月的总行程距离值最高。</p><p>您可能会探索八月的行程距离值最高是否是因为八月的骑行次数更多，还是因为某些骑行时间更长导致行程距离最高。</p></td></tr></tbody></table>

#### 标记的平均值

这种解释类型描述了度量的平均值何时与总和相关。比较平均值是低还是高，或者记录数是低还是高。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><p><b>此解释显示：</b></p><ul><li>源可视化项中使用的维度的每个值的目标度量的平均值。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在每个条形上可查看其详细信息。</li><li>滚动查看更多图表。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p><b>分析的后续步骤：</b></p><ul><li>比较平均值是低还是高，或者记录数是低还是高。例如，利润高是因为您卖了很多东西还是因为您卖了昂贵的东西？</li><li>尝试弄清楚为什么已分析标记具有明显更高或更低的平均值。</li></ul><p>&nbsp;</p></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_ar_ctr.png" alt="选择了平均出行距离维度，并解释平均出行距离正在增加所解释标记的出行距离预期总和。"><p>在此示例中，八月的平均行程距离与大多数月份相比并没有显著提高或降低。这表明八月的行程距离更高是因为八月的骑行次数更多，而不是人们的骑行时间更长。</p></td></tr></tbody></table>

### 产生影响的单一值

使用此解释来了解构成已分析标记的记录值的组成。

这种解释类型确定非可视化维度中的单个值何时可能对已分析标记的聚合值造成影响。非可视化维度是存在于数据源中，但当前未在视图中使用的维度。

此解释表明何时某个维度的每个基础记录具有相同的值，或者何时某个维度值因许多或少数记录对于已分析标记具有相同的单个值而很突出。

**注意**：有关解释中常用术语的定义，请参见[解释中的术语和概念](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#TermsToKnow "链接到解释中使用的 Tableau 术语和概念的定义。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>此解释显示：</b><ul><li>已分析标记（蓝色条形）与源可视化项中的所有标记（灰色条形）的维度的单个值的记录数百分比。</li><li>已分析标记（蓝色条形）与源可视化项中的所有标记（灰色条形）的维度的所有其他值的记录数百分比。</li><li>已分析标记（蓝色条形）与所有标记（灰色条形）中某个维度的单个值的目标度量的平均值。</li><li>已分析标记（蓝色条形）与源可视化项中的所有标记（灰色条形）的维度的所有其他值目标度量的平均值。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在每个条形上可查看其详细信息。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p><b>分析的后续步骤：</b></p><ul><li>使用此解释来了解构成已分析标记的记录值的组成。</li><li>作者可能想要创建一个新的可视化项来探索本解释中出现的任何未可视化的维度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_rsv_ctr.png" alt="所选标记的“数据解释”功能详细信息，其中的条形图显示影响该值的记录。"><p>在此示例中，统计分析表明，许多次骑行来自 Back Bay 车站附近。请注意，“Station Neighborhood”（车站附近）是一个未可视化的维度，它与源可视化项的基础数据中的“Trip Distance”（行程距离）有某种关系。</p></td></tr></tbody></table>

### 主要促成因素

使用此解释查看构成已分析标记的最大部分的值。

对于 COUNT 聚合，主要促成因素显示具有最多记录的维度值。对于 SUM，此解释显示具有最大部分和的维度值。

### 产生影响的维度

使用此解释来了解构成已分析标记的记录值的组成。

这种解释类型表明，未可视化维度的分布可能对已分析标记的聚合值产生影响。这种类型的解释用于目标度量总和、计算及平均值。非可视化维度是存在于数据源中，但当前未在视图中使用的维度。

**注意**：有关解释中常用术语的定义，请参见[解释中的术语和概念](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#TermsToKnow "链接到解释中使用的 Tableau 术语和概念的定义。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>此解释显示：</b><ul><li>源可视化项中已分析标记（蓝色条形）维度的所有值的记录数与所有标记（灰色条形）维度的所有值的百分比。</li><li>已分析标记（蓝色条形）某个维度的所有值与所有标记（灰色条形）某个维度的所有值的目标度量平均值。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在每个条形上可查看其详细信息。</li><li>滚动查看更多图表。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p><b>分析的后续步骤：</b></p><ul><li>使用此解释来了解构成已分析标记的记录值的组成。</li><li>作者可能想要创建一个新的可视化项来探索本解释中出现的任何未可视化的维度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_rd_ctr.png" alt="所选标记及其分布的“数据解释”功能详细信息。"><p>在这个例子中，统计分析表明，与整体评分相比，从南部车站和 MIT 骑行的次数更多，从 Charles Circle 和 Kendall 骑行的次数更少。</p><p>请注意，“Station Name”（车站名称）是一个未可视化的维度，它与源可视化项的基础数据中的“Trip Distance”（行程距离）有某种关系。</p></td></tr></tbody></table>

### 产生影响的度量

这种解释类型表明，未可视化度量的平均值可能对已分析标记的聚合值产生影响。非可视化度量是存在于数据源中，但当前未在视图中使用的度量。

这种解释可以揭示未可视化度量与目标度量之间的线性或二次关系。

**注意**：有关解释中常用术语的定义，请参见[解释中的术语和概念](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#TermsToKnow "链接到解释中使用的 Tableau 术语和概念的定义。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>此解释显示：</b><ul><li>目标度量的总和与视图中已分析标记（蓝色圆圈）和所有标记（灰色圆圈）的未可视化度量的平均值之间的关系。</li><li>如果目标度量的总和高或低，因为未可视化度量的平均值高或低。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停每个圆圈上可查看其详细信息。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p><b>分析的后续步骤：</b></p><ul><li>作者可能想要创建一个新的可视化项来探索本解释中出现的任何未可视化的度量。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_rm_ctr.png" alt="所选度量的“数据解释”功能详细信息。"><p>在这个例子中，行程距离很长的一个可能原因是平均租用总时间也很长。</p></td></tr></tbody></table>

## 其他要探索的内容

此部分提供了已分析标记独特或不寻常的可能原因。这些解释：

- 不会解释为什么这个标记的值之所以是值的原因。
- 与源可视化项中的度量值没有任何关系。
- 不考虑任何目标度量。

### 其他感兴趣的维度

使用此解释来了解构成已分析标记的记录值的组成。

与视图中所有其他标记的值分布相比，已分析标记中未可视化维度的分布是不寻常的。非可视化维度是存在于数据源中，但当前未在视图中使用的维度。

**注意**：有关解释中常用术语的定义，请参见[解释中的术语和概念](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm#TermsToKnow "链接到解释中使用的 Tableau 术语和概念的定义。")。

<table style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 100px;"><col style="width: 10px;"><col style="width: 100px;"></colgroup><tbody><tr><td><b>此解释显示：</b><ul><li>源可视化项中已分析标记（蓝色条形）维度的所有值的记录数与所有标记（灰色条形）维度的所有值的百分比。</li></ul><p><b>探索选项：</b></p><ul><li>将鼠标悬停在每个条形上可查看其详细信息。</li><li>滚动查看更多图表。</li><li>选择<span class="uicontrol">“打开”</span><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_openviewicon.png" alt="“打开视图”图标。"> 图标以查看可视化项的更大版本。</li></ul><p><b>分析的后续步骤：</b></p><ul><li>使用此解释来了解构成已分析标记的记录值的组成。</li><li>作者可能想要创建一个新的可视化项来探索本解释中出现的任何未可视化的维度。</li></ul></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/explaindata_exp_rd_tvd.png" alt="其他感兴趣维度的“数据解释”功能详细信息。"><p>在此示例中，很大比例的记录与阴天天气相关。因为数据是关于波士顿的自行车租赁，并且已分析标记是八月的行程距离，我们可以假设天气通常温暖潮湿。人们可能会在阴天更频繁地租用自行车，以避免炎热。八月也有可能有更多的阴天。</p></td></tr></tbody></table>