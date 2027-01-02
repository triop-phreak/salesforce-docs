---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bf2a465bd507e088b65e4748be051ad3c50f9708761a0913c5929382ad42ed7
title: 突出显示动作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc9151d45609d1ffe8984c12b15b18204981a79ff8c094336151abff7f9c14ae
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 突出显示动作

通过为特定标记着色，灰显其他所有标记，突出显示动作可以引起对感兴趣的标记的注意。您可以在视图中使用各种工具突出显示标记。例如，您可以手动选择要突出显示的标记，使用图例选择相关标记，使用荧光笔在上下文中搜索标记或创建高级突出显示动作。

下表描述了不同的方法，您可以使用这些方法在视图、仪表板或故事中突出显示标记。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">突出显示方法</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">好处</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">当您可能要使用此项时</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm#Select" class="xref">选择标记</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>手动选择要在视图中突出显示的一组标记。</li><li><p>您的选择会随工作簿一起保存。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>当您想要手动突出显示选择的标记并灰显所有其他项时。</li><li><p>完全适用于具有少量数据的小型域或视图。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">图例</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>支持单向和双向突出显示。</li><li><p>突出显示颜色、大小或形状。</p></li><li><p>您可以从工具栏中对工作簿或工作表禁用或启用突出显示动作。</p></li><li><p>所选内容与工作簿一起保存，并且可在仪表板中以及在发布时将它们包含在内。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>当您想要重点关注视图中的某些成员并灰显所有其他项时。</li><li><p>当您想要只使用图例或使用图例和视图进行突出显示时。</p></li><li><p>完全适用于具有少量数据的小型域或视图。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">荧光笔</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>使用关键字搜索视图中的数据点，或者从下拉列表中进行选择。</li><li><p>突出显示标记，同时维护其他数据点的上下文。</p></li><li><p>当基础数据更新时，自动更新值。</p></li><li><p>添加到工作表中的荧光笔也会出现在仪表板和故事中。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>当您想要为包含在视图中的离散字段突出显示一个标记或一组标记时。</li><li><p>当您想要使用即时突出显示功能进行特殊比较时。</p></li><li><p>完全适用于大型域和大量数据。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">动作（仅限 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>根据您定义的标准突出显示数据。</li><li><p>指定突出显示动作所要应用于的源和目标工作表。</p></li><li><p>指定要用于突出显示的字段。</p></li><li><p>您可以指定要针对同一单击操作运行的不同类型的动作（例如筛选和突出显示）。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>当您想要在仪表板中构建交互式地探索功能时。</li><li><p>当您想要使用特定字段突出显示仪表板中的数据点时。</p></li></ul></td></tr></tbody></table>

## 此部分中的其他文章