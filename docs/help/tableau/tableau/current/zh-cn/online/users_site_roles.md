---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3986647bc3ac9ab66c356329036c1f8bc573be7d57def7a28b485da03c4793bd
title: 设置用户的站点角色
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/zh-cn/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c18f8921d81fb6304fb4bc6fcff473fdb7602b8e4be1e504e5436c57f6c0fc51
description: Set users' site roles to determine their level of access on a site.
---
[跳转到主要内容](#main-content)

# 设置用户的站点角色

在 Tableau Cloud 上向站点中添加用户时，不管用户的许可证类型如何，您都必须向他们应用一个_站点角色_。站点角色代表了一个用户可在站点上享有的最大访问权限级别。连同内容权限一起，站点角色确定谁可以发布内容、与内容进行交互或仅查看已发布的内容，或者谁可以管理站点的用户和管理站点本身。

## 用户许可证、站点角色和内容权限如何协同工作

用户的许可证类型、站点角色和内容权限的交集确定用户在 Tableau 站点上具有的访问级别。

1. 许可证类型与用户关联。要分配给用户的站点角色确定他们将需要的许可证类型。
    
    如果用户是多个 Tableau Cloud 站点的成员，则他们必须拥有其所属每个站点的许可证。
2. 站点角色也在用户级别设置。如果用户是多个 Tableau Cloud 站点的成员，他们将拥有独立的站点角色。例如，同一用户可在一个站点上具有站点管理员 “Creator”站点角色，并在另一个站点上具有“Viewer（查看者）”站点角色。
    
    站点角色定义用户可以拥有的最大能力。
3. 用户是否能够拥有站点角色的最大能力取决于内容资源（项目、数据源、工作簿）上设置的权限。

例如，假设用户在站点上具有以下访问权限：

- “Creator”许可证
- “Explorer”站点角色
- 项目的“保存”权限能力

在这种情况下，许可证允许在 Web 编辑环境或 Tableau Desktop 中连接和创建新数据源，并且权限规则允许它们保存在项目中。但是，他们的站点角色会阻止他们进行保存，因此他们的有效权限不包括保存能力。因此，用户无法将内容发布到站点。

即使用户具有 Creator 许可证和 Creator 站点角色，如果他们在至少一个项目上没有保存能力，则无法将任何内容发布到站点。

有关详细信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

## 更改用户的站点角色

1. 以站点管理员身份登录站点并转到“用户”区域。
2. 选择用户，然后选择“动作”\>“站点角色”。
    
    ![带有打开的下拉菜单的站点用户表，其中显示了移除用户的选项。](/tableau/current/zh-cn/online/zh-cn/Img/users_siterole_change.png)
3. 选择新站点角色，然后单击“更改站点角色”。
    
    ![选择新的站点角色。](/tableau/current/zh-cn/online/zh-cn/Img/users_siterole_change_select_new.png)
    
    您可以将指针悬停在信息图标上以显示一个矩阵，该矩阵显示每个站点角色允许的一般功能的最大级别。有关详细信息，请继续阅读[允许每个站点角色所具有的一般能力](#site-role-capabilities-summary)。

## 允许每个站点角色所具有的一般能力

**注意：**此信息侧重于_站点_角色，并且更加泛化。有关每个_许可证_角色的可用常见具体任务的列表，请参见 Tableau 定价页面上[“团队和组织定价”](https://www.tableau.com/zh-cn/pricing/teams-orgs "在新浏览器窗口中打开适用于基于订阅的许可的 Tableau 定价页面")选项卡上的表格。

### Tableau 站点角色

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">站点角色名称</th><th style="background-color:#ccc;">此站点角色允许的最大能力</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>不使用许可证的租户角色</strong></p></td></tr><tr><td colspan="2">— 具有此角色的用户可以访问 Tableau Cloud Manager。</td></tr><tr><td>云管理员</td><td><p>仅在 Tableau Cloud Manager 上可用；不可在 Tableau Cloud 站点上分配。</p><p>此角色是 Tableau Cloud 中最高级别的管理角色，可以在租户级别创建站点、管理用户以及在整个组织内分配许可证。</p><p>云管理员不消耗许可证，只能访问 Tableau Cloud Manager。为了获得站点访问权限，云管理员可以通过 Tableau Cloud Manager 为自己分配站点角色，从而获得对租户内任何站点的访问权限。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm" class="xref">使用 Tableau Cloud Manager</a>。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>使用 <span class="mc-variable Variables.sku-creator variable">Creator</span> 许可证的站点角色</strong></p></th></tr><tr><td colspan="2"><p>— 具有这些站点角色的用户能够访问诸如 Tableau Prep、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Bridge 和 Tableau Mobile 等 Tableau 客户端。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">站点管理员 Creator</span></p></td><td><p>这是 Tableau Cloud 站点的最高级别访问权限。</p><p>不受限制地访问上述内容（但在站点级别）。在浏览器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中连接到 Tableau 或外部数据；构建和发布内容。</p><p>在 Tableau Server 上，服务器管理员可以确定是否允许站点管理员管理用户并分配站点角色和站点成员身份。默认情况下，在 Tableau Server 上，允许站点管理员具有这些能力，并且始终在 Tableau Cloud 上允许站点管理员具有这些能力。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>这类似于以前的“发布者”站点角色，但允许新功能。此站点角色为非管理员提供最高级别的<em>内容</em>访问权限。</p><p>在浏览器中连接到 Tableau 或外部数据、构建和发布流程、数据源及工作簿、访问仪表板起始模板，并在发布的视图上使用交互功能。还可以从 Tableau Prep 或 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中连接到数据、发布（上载/保存）和下载流程、工作簿及数据源。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 许可证的站点角色</p></th></tr><tr><td colspan="2"><p>具有这些站点角色的用户可从浏览器或 Tableau Mobile 中访问服务器。</p></td></tr><tr><td><p>站点管理员 Explorer</p></td><td><p>与站点管理员 Creator 具有相同的站点和用户配置访问权限，但无法从 Web 编辑环境中连接到外部数据或虚拟连接。</p><p>可连接到 Tableau 已发布数据源来创建新工作簿，以及编辑和保存现有工作簿。无法编辑和保存现有流程。无法发布 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer（可发布）</p></td><td><p>可以使用现有数据源从 Tableau Desktop 中发布新内容、浏览发布的视图并与之交互，以及使用所有交互功能。</p><p>在 Web 编辑环境中，可以编辑和保存现有工作簿。可以运行 Tableau Prep 流程（如果被授予<span class="uicontrol">“运行流程”</span>权限）。无法通过工作簿中嵌入的数据连接保存新的独立数据源，并且无法连接到外部数据或虚拟连接，或创建新的数据源。无法编辑和保存现有流程。无法发布 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer</p></td><td><p>可浏览发布的视图并与之交互。可订阅内容、创建数据驱动型通知、连接到 Tableau 已发布数据源并在 Web 制作环境中打开工作簿以进行临时查询，但无法保存其工作。无法连接到虚拟连接。无法编辑和保存现有流程。无法发布或运行 Tableau Prep 流程。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>使用“Viewer（查看者）”许可证的站点角色</p></th></tr><tr><td><p>Viewer（查看者）</p></td><td><p>可查看其他人创建的已发布视图，并可使用大多数交互功能。可以订阅视图并以图像或摘要数据形式下载。无法连接到数据；创建、编辑或发布内容；或设置数据通知。</p><p>有关特定能力的列表，请参见 <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/zh-cn/pricing/teams-orgs" target="_blank" title="链接将在新浏览器标签页中打开 Tableau 许可证定价页面">Tableau 定价页面</a>上的表格中的“<strong>Viewer</strong>（查看者）”列。</p><p><strong>注意：</strong>尽管以前的版本中存在“Viewer（查看者）”站点角色，但新的“Viewer（查看者）”站点角色具有额外的能力。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>其他站点角色</p></th></tr><tr><td><p>未许可</p></td><td><p>“未许可”用户无法登录到 Tableau Server 或 Tableau Cloud。在以下情况下，会为用户分配“未许可”角色：</p><ul><li><p>您从 CSV 文件导入用户，并且这些用户的许可级别设置为未许可。</p></li><li><p>在添加或导入用户时达到了可用许可证的数量。</p></li><li><p>您删除了拥有站点内容的用户。用户将仍然拥有该内容，但无法对其进行任何操作。</p></li></ul><p></p></td></tr></tbody></table>

## 谁能够发布内容

以下站点角色允许指定级别的发布访问权限。

- 站点管理员 Creator 和 Creator 允许完全连接和发布访问权限。
    
    这包括从 Tableau Desktop 和 Web 编辑环境中连接到数据以及发布新流程、新工作簿和新数据源。这些站点角色还允许编辑和保存现有已发布工作簿，或者将更新发布到现有数据源。
- “Explorer（可发布）”和“站点管理员 Explorer”具有受限的发布能力，如[允许每个站点角色所具有的一般能力](#site-role-capabilities-summary)中所述。
- “Explorer”、“Viewer（查看者）”、“只读”和“未许可”不允许发布。