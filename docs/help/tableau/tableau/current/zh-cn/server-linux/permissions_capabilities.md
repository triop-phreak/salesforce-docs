---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 201e630cbe87ad790d6de1506466237a11f8ddaa7852467d062ae64ff2007ef9
title: 权限能力和模板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01bf4271ff525a348c2a16b046c5488c2df2eae8b6976d229de2e8be91375235
description: Understand permission capabilities and templates for assigning content access.
---
[跳转到主要内容](#main-content)

# 权限能力和模板

权限由能力（即对一部分内容执行给定操作的能力，例如查看、筛选、下载或删除）组成。对话框的“权限规则”区域中的每一行是一条_权限规则_。权限规则是该行中组或用户的每个能力（已允许、已拒绝或未指定）的设置。权限规则具有可用的_模板_，使快速分配能力变得更加容易。也可以复制和粘贴权限规则。

**注意**：在项目的权限对话框中，有适用于每种内容类型的选项卡： “项目”、“工作簿”、“数据源”等。添加权限规则后，所有内容类型中所有能力的默认值均为“未指定”。若要允许或拒绝针对每种内容类型的能力，必须依次转到权限对话框的每个选项卡。这将为项目中该类型的所有内容（例如所有工作簿）设置模式。在特定内容的权限对话框中，没有选项卡，并且权限规则仅适用于该内容。

## 模板

模板将通常根据常见用户方案分配在一起的能力集（“查看”、“浏览”、“发布”和“管理”）分组。分配模板会将其包含的能力设置为“已允许”，并将其余能力保留为“未指定”。模板是累积的，因此“浏览”模板包括“查看”模板中的所有能力加上其他能力。所有内容还具有**“无”**（将所有能力设置为未指定）和**“已拒绝”**（将所有能力设置为已拒绝）模板。

模板是一个起点，可以在应用模板后进行调整。也可以在完全不使用模板的情况下授予或拒绝能力。在这两种情况下，模板列随后都将显示“自定义”。

## 复制和粘贴权限

如果需要将权限规则分配给多个组或用户，则可以将权限规则从一个规则复制并粘贴到另一个规则。不能在包含“项目主管”状态的规则中复制或粘贴。

1. 打开要从中复制的现有规则的操作菜单 (...) ，然后选择“复制权限”。仅当规则未处于编辑模式时，此选项才可用。
2. 选择要在其上粘贴的现有规则。您也可以通过单击“+添加组/用户规则”并选择组或用户来创建新规则。
3. 打开“操作”菜单 (...)，然后选择“粘贴权限”。

## 有效权限

请记住，仅仅因为用户被授予给定规则中的能力并不意味着他们将有能力执行该操作。用户可以执行的操作有站点角色上限（请参见[权限、站点角色和许可证](https://help.tableau.com/current/server-linux/zh-cn/permission_license_siterole.htm)），并且可能需要比较多个权限规则以评估给定用户的最终能力（请参见[有效权限](https://help.tableau.com/current/server-linux/zh-cn/permission_effective.htm)）。

## 能力

每个内容类型都有特定的能力：

### 项目

项目只有两个能力和两个模板。有关项目主管以及如何分配他们的详细信息，请参见[项目管理](https://help.tableau.com/current/server-linux/zh-cn/permissions_projects.htm#projectpermissions)。

#### “查看”模板

![“查看”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_view_icon.png)**“查看”**使用户能够查看项目。如果没有授予用户“查看”能力，则他们将看不到项目。授予项目的“查看”能力并不意味着用户可以看到项目中的任何内容，而只是意味着项目本身存在。

#### “发布”模板

![“保存”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_save_icon.png)**“发布”**使用户能够通过 Tableau Desktop 或 Tableau Prep Builder 将内容发布到项目。通过 Web 制作将内容移到项目中或将内容保存到项目也需要“发布”能力。

### 工作簿

#### “查看”模板

![“查看”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_view_icon.png)**“查看”**使用户能够查看工作簿或视图。如果没有授予用户“查看”能力，则他们将看不到工作簿。

![“筛选器”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_filter_icon.png)**“筛选器”**使用户能够与视图中的筛选器（包括“只保留”和“排除”筛选器）交互。缺少此能力的用户将不会在视图中看到筛选器控件。

![“查看注释”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_viewcomments_icon.png)**“查看注释”**使用户能够查看与工作簿中的视图关联的注释。

![“添加注释”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_addcomments_icon.png)**“添加注释”**使用户能够为工作簿中的视图添加注释。

![“下载完整数据”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_downloadimage_icon.png)**“下载图像/PDF”**使用户能够以 PNG、PDF 或 PowerPoint 格式下载每个视图。

![“下载总和数据”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_downloadsumdata_icon.png)**“下载摘要数据”**使用户能够查看视图或他们选择的标记中的聚合数据，并（以 CSV 格式）下载该数据。

#### “浏览”模板

![“共享自定义”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_sharecustomized_icon.png)**“共享自定义”**使用户能够将他们的自定义视图添加到工作簿上可见的“其他视图”列表中。

- 如果此能力被拒绝，用户在创建自定义视图时将看不到“对其他人可见”选项。有关详细信息，请参见[“使用自定义视图”](https://help.tableau.com/current/pro/desktop/zh-cn/customview.htm)。此能力不会影响通过共享对话框或通过复制链接共享自定义视图的能力。

![“下载完整数据”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_downloadfulldata_icon.png)**“下载完整数据”**使用户能够查看视图或他们选择的标记中的基础数据，并（以 CSV 格式）下载该数据。

- 下载完整数据与完整数据查询不是一回事，后者由 API 代表用户使用。

![Web 编辑图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_webedit_icon.png)**“Web 编辑”**使用户能够在基于浏览器的制作环境中编辑视图。

- 在浏览器中创建新内容或者通过 Web 编辑界面保存视图需要特定的能力组合。有关详细信息，请参见[“Web 编辑”和“Web 制作”](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#webauthor)。
- 还必须为整个站点启用“Web 编辑”功能，否则，即使具有此能力的用户也无法进行 Web 编辑。有关详细信息，请参见[设置站点的 Web 制作访问权限](https://help.tableau.com/current/server/zh-cn/web_author_enable.htm)。

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_explain_data_icon.png)**“运行‘数据解释’功能”**使用户能够在编辑和查看模式下对标记运行“数据解释”功能。

- 为了在用户选择工作簿中的标记时将“数解释据”功能显示为选项，还必须启用该功能作为站点设置。若要在查看模式下使用“数据解释”功能，作者还必须从“数据解释”功能设置中的工作簿内允许该功能。有关详细信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/pro/desktop/zh-cn/explain_data_control_access.htm)。

![完整数据查询](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_full_data_query.png) **完整数据查询**允许 API 或代理访问工作簿数据源中的基础数据。

- 完整数据查询 (FDQ) 与下载完整数据不同。FDQ 是一种直通权限能力，它与“API 访问”或“AI 访问”结合使用，允许 API 或智能体代表用户查询工作簿的数据。
- FDQ 保证用户筛选器仅在是数据源筛选器（而不是工作簿或工作表级别的筛选器）时强制执行。必须将具有用户筛选器的行级安全性设置为数据源筛选器。
- VizQL Data Service 与工作簿数据的交互需要 FDQ 和 API 访问权限能力。
- 如果不允许 FDQ，仪表板中的 Tableau Agent 只能访问摘要数据，因此发现更深入见解和分析的能力有限。FDQ 是 Tableau Agent 的全部功能所必需的。

#### “发布”模板

![“下载工作簿并保存为”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_downloadwkbksaveas_icon.png)**“下载工作簿/保存副本”**使用户能够（以 TWBX 格式）下载打包工作簿。使用户能够从 Web 编辑界面中将副本保存（发布）为新工作簿。

![“保存”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_save_icon.png)**“覆盖”**使用户能够覆盖（保存）服务器上的内容或资产。

- 允许时，用户可以在 Web 制作过程中重新发布工作簿、数据源或流程，或者保存工作簿或流程，从而成为所有者并获得所有权限。所有权更改后，就像任何其他用户一样，原始所有者对工作簿的访问权限由其权限确定。

![“API 访问”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_api_access_icon.png)**API 访问**允许用户使用 VizQL Data Service 查询工作簿的数据源。有关详细信息，请参见 [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/zh-cn/index.html)。

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_ai_access.png)**AI 访问**允许用户使用仪表板中的 Tableau Agent，包括“仪表板概述”、“仪表板见解”和“仪表板问答”。

- 同时授予“完整数据查询”，以便 AI 工具可以访问可视化项中的摘要数据之外的更多内容。

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_metrics_icon.png)**“创建/刷新指标”**使用户能够在工作簿中的视图上创建指标，并使用户能够从这些视图创建的任何指标进行刷新。Tableau Cloud 的旧指标功能已于 2024 年 2 月停用，并将在 Tableau Server 版本 2024.2 中停用。有关详细信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。

#### “管理”模板

![“移动”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_move_icon.png)**“移动”**使用户能够项目之间移动工作簿。有关详细信息，请参见[移动内容](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#MoveContent)。

![“删除”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_delete_icon.png)**“删除”**使用户能够删除工作簿。

![“设置权限”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_setperms_icon.png)**“设置权限”**使用户能够为工作簿创建权限规则。

![数据提取刷新权限能力的图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_extract_refresh.jpg)**“刷新数据提取”**使用户能够触发该工作簿的数据提取刷新。

### 视图

在未处于锁定项目中并且不将工作表显示为用于导航的标签的工作簿中，视图（工作表、仪表板、故事）在发布时会继承工作簿权限，但必须对单独的视图进行任何权限规则更改。“查看”能力与适用于工作簿的那些能力相同，但**“覆盖”**、**“下载工作簿/保存副本”**和**“移动”**除外，这些能力仅在工作簿级别可用。

建议尽可能显示导航工作表标签以便视图继续从工作簿继承其权限。

### 数据源

#### “查看”模板

![“查看”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_view_icon.png)**“查看”**使用户能够查看服务器上的数据源。

![“连接”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_connect_icon.png)“**连接”**使用户能够在 Tableau Desktop、Tableau Prep Builder、“数据问答”(Ask Data) 功能或 Web 编辑中连接到数据源。

- 如果工作簿作者将其凭据嵌入已发布工作簿中发布的数据源，则本质上是嵌入了他们的**“连接”**能力。因此，用户将能够查看工作簿中的数据，而不管他们自己对于该数据源的**“连接”**能力如何。如果工作簿作者未将其凭据嵌入发布的数据源，则用户需要自己的数据源**“连接”**能力才能使用工作簿。有关详细信息，请参见[已发布 Tableau 数据源的数据访问权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#PublishedData)。
- 用户必须具有数据源的**“连接”**能力才能使用“数据问答”(Ask Data) 功能和创建“数据问答”(Ask Data) 功能镜头。有关详细信息，请参见[“为站点和数据源启用‘数据问答’（Ask Data）功能”](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_enable.htm#ensure-that-users-can-access-a-data-source)。

#### “浏览”模板

![“下载数据源”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_downloaddatasource_icon.png)**“下载数据源”**使用户能够（以 TDSX 格式）从服务器下载数据源。

- 必须在本地使用多维数据集数据源，如 Microsoft Analysis Services 或 Oracle Essbase 连接的那些数据源。若要将发布的数据源下载到 Tableau Desktop，用户必须具有“下载”能力。有关详细信息，请参见[多维数据集数据源](https://help.tableau.com/current/server-linux/zh-cn/datasource_cube.htm)。

#### “发布”模板

![“保存”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_save_icon.png)**“覆盖”**使用户能够将数据源发布到服务器，并覆盖服务器上的数据源。

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_api_access_icon.png)**API 访问**允许用户使用 VizQL Data Service 查询数据源。有关详细信息，请参见 [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/zh-cn/index.html)。

![“创建指标定义”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_pulse_metric_icon.png) **创建指标定义**允许用户连接到数据源来创建 Tableau Pulse 指标定义。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)。

#### “管理”模板

![“删除”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_delete_icon.png)**“删除”**使用户能够删除数据源。

![“设置权限”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_setperms_icon.png)**“设置权限”**使用户能够为数据源创建和编辑权限规则。

![数据提取刷新权限能力的图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/perms_extract_refresh.jpg)**“刷新数据提取”**使用户能够触发数据源的数据提取刷新。

### 其他类型的资产

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>“查看”模板</td><td>“浏览”模板</td><td>“发布”模板</td><td>“管理”模板</td></tr><tr><td>流程</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看流程。</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_downloaddatasource_icon.png" alt="“下载数据源”图标。"><b>“下载流程”</b>使用户能够（以 TFLX 格式）下载流程。</td><td><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_connect_icon.png" alt="“连接”图标。"><b>“运行”</b>使用户能够运行流程。</p><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够发布流程和覆盖已发布流程。</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_move_icon.png" alt="“移动”图标。"><b>“移动”</b>使用户能够项目之间移动资产。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#MoveContent" class="xref">移动内容</a>。</p><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_delete_icon.png" alt="“删除”图标。"><b>“删除”</b>使用户能够删除资产。</p><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_setperms_icon.png" alt="“设置权限”图标。"><b>“设置权限”</b>使用户能够为资产创建权限规则。</p><p>&nbsp;</p></td></tr><tr><td>数据角色</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看数据角色。</td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够发布数据角色、覆盖已发布数据角色，并编辑已发布数据角色的同义词。</td></tr><tr><td>指标（已停用）</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看指标。</td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够<span>覆盖指标并编辑指标的详细信息。 </span></td></tr><tr><td>“数据问答”(Ask Data) 功能镜头</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看镜头。</td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够编辑镜头。</td></tr><tr><td>虚拟连接</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看虚拟连接。 <p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_connect_icon.png" alt="“连接”图标。"><b>“连接”</b>使用户能够使用虚拟连接来连接到数据。</p></td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够编辑虚拟连接。</td></tr><tr><td>数据库</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看数据库。</td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够编辑数据库的元数据。</td></tr><tr><td>表</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看表。</td><td>不适用</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_save_icon.png" alt="“保存”图标。"><b>“覆盖”</b>使用户能够编辑表的元数据。</td></tr><tr><td>集合</td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/perms_view_icon.png" alt="“查看”图标"><b>“查看”</b>使用户能够查看集合。</td><td>不适用</td><td>不适用</td><td>不适用</td></tr></tbody></table>

\*默认情况下，虚拟连接有一个自定义模板，该模板将“查看”能力设置为“已允许”，但不设置“连接”能力。请务必将“连接”能力设置为“已允许”，以便用户可以使用虚拟连接进行连接。