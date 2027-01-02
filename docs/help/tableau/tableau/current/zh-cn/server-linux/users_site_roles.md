---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f6c1a480d77071f300d45f69a1146d0efd394dc24b96c7e0efc152046d80702
title: 设置用户的站点角色
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5d536c65887d99c113322345ddc5addd69bc000e8909a7be05ff705c5436256
description: Set users' site roles to determine their level of access on a site.
---
[跳转到主要内容](#main-content)

# 设置用户的站点角色

在 Tableau Server 上向站点中添加用户时，不管用户的许可证类型如何，您都必须向他们应用一个_站点角色_。站点角色代表了一个用户可在站点上享有的最大访问权限级别。连同内容权限一起，站点角色确定谁可以发布内容、与内容进行交互或仅查看已发布的内容，或者谁可以管理站点的用户和管理站点本身。

期望使用 Windows 版 Tableau Server？请参见[设置用户的站点角色](https://help.tableau.com/current/server/zh-cn/users_site_roles.htm "在新浏览器选项卡中打开主题")。

## 用户许可证、站点角色和内容权限如何协同工作

用户的许可证类型、站点角色和内容权限的交集确定用户在 Tableau 站点上具有的访问级别。

**注意：**“服务器用户”选项卡标题顶部的许可证级别计数可能与“最大用户角色”筛选器下的计数不同，因为某些用户在站点之间具有不同的角色。

1. 许可证类型与用户关联。要分配给用户的站点角色确定他们将需要的许可证类型。
    
    在 Tableau Server 上的多站点环境中，用户的许可证应用于用户所属的所有站点。
2. 站点角色也在用户级别设置。在多站点环境中，您在每个站点上分配站点角色。例如，同一用户可在一个站点上具有“站点管理员 “Creator”站点角色，并在另一个站点上具有“Viewer（查看者）”站点角色。
    
    站点角色定义用户可以拥有的最大能力。
3. 用户是否能够拥有站点角色的最大能力取决于内容资源（项目、数据源、工作簿）上设置的权限。

例如，假设用户在站点上具有以下访问权限：

- Creator 许可证（由于其在另一个站点上的访问权限而获得）
- Explorer 站点角色（此站点上）
- 项目的“保存”权限能力（此站点上）

在这种情况下，许可证允许在 Web 编辑环境或 Tableau Desktop 中连接和创建新数据源，并且权限规则允许它们保存在项目中。但是，他们的站点角色会阻止他们进行保存，因此他们的有效权限不包括保存能力。因此，用户无法将内容发布到站点。

即使用户具有 Creator 许可证和 Creator 站点角色，如果他们在至少一个项目上没有保存能力，则无法将任何内容发布到站点。

有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。

## 更改用户的站点角色

1. 以服务器或站点管理员或者具有管理员配置文件（包含足够功能）的用户身份登录站点，并转到“用户”区域。
    
    如果您是站点管理员，并且未看到“用户”区域，请咨询服务器管理员，了解他们是否为站点管理员拒绝了用户管理能力。
2. 选择用户，然后选择“动作”\>“站点角色”。
    
    ![带有打开的下拉菜单的站点用户表，其中显示了移除用户的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users_siterole_change.png)
3. 选择新站点角色，然后单击“更改站点角色”。
    
    ![选择新的站点角色。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users_siterole_change_select_new.png)
    
    您可以将指针悬停在信息图标上以显示一个矩阵，该矩阵显示每个站点角色允许的一般功能的最大级别。有关详细信息，请继续阅读[允许每个站点角色所具有的一般能力](#site-role-capabilities-summary)。

## 允许每个站点角色所具有的一般能力

下表列出了许可证类型、每种类型允许具有的最高级别站点角色，并汇总了每个站点角色允许的最大能力。

### 本文所涵盖的内容以及在何处查找本文未涵盖的内容

- 此信息侧重于_站点_角色，并且更加泛化。有关每个_许可证_角色的可用常见具体任务的列表，请参见 Tableau 定价页面上[“团队和组织定价”](https://www.tableau.com/zh-cn/pricing/teams-orgs "在新浏览器窗口中打开适用于基于订阅的许可的 Tableau 定价页面")选项卡上的表格。
- 若要详细了解基于内核的许可与基于用户的许可的关系、许可证如何转移或其他特定许可过渡方案，请先阅读以下主题：
    
    [从基于内核的许可迁移到基于角色的许可](https://help.tableau.com/current/server-linux/zh-cn/licensing_migrate_from_core.htm)
    
    [许可疑难解答](https://help.tableau.com/current/server-linux/zh-cn/unlicensed.htm)
    
    [基于内核的许可证模式](https://help.tableau.com/current/server-linux/zh-cn/license_product_keys.htm#Core-bas)（了解许可模式和产品密钥）

### Tableau 站点角色

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">站点角色名称</th><th style="background-color:#ccc;">此站点角色允许的最大能力</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>使用 <span class="mc-variable Variables.sku-creator variable">Creator</span> 许可证的站点角色</strong></p></th></tr><tr><td colspan="2"><p>— 具有这些站点角色的用户能够访问诸如 Tableau Prep、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Bridge 和 Tableau Mobile 等 Tableau 客户端。</p></td></tr><tr><td><p>服务器管理员</p></td><td><p>仅在 Tableau Server 上可用；不适用于 Tableau Cloud。</p><p>此站点角色始终占用服务器上激活的“Creator”和“Explorer”之间的最高许可证。它允许对 Tableau Server 浏览器环境的配置设置、服务器上的所有站点、用户和组以及诸如流程、项目、数据源（包括连接信息）和工作簿等所有内容资产进行不受限制的访问。</p><p>从浏览器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中连接到 Tableau 已发布数据源或外部数据；创建和发布新数据源；制作和发布工作簿。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">站点管理员 Creator</span></p></td><td><p>这是 Tableau Cloud 的最高级别访问权限。</p><p>不受限制地访问上述内容（但在站点级别）。在浏览器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中连接到 Tableau 或外部数据；构建和发布内容。</p><p>在 Tableau Server 上，服务器管理员可以确定是否允许站点管理员管理用户并分配站点角色和站点成员身份。默认情况下，在 Tableau Server 上，允许站点管理员具有这些能力，并且始终在 Tableau Cloud 上允许站点管理员具有这些能力。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>这类似于以前的“发布者”站点角色，但允许新功能。此站点角色为非管理员提供最高级别的<em>内容</em>访问权限。</p><p>在浏览器中连接到 Tableau 或外部数据、构建和发布流程、数据源及工作簿、访问仪表板起始模板，并在发布的视图上使用交互功能。还可以从 Tableau Prep 或 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中连接到数据、发布（上载/保存）和下载流程、工作簿及数据源。</p><p>可以为此站点角色授予管理员配置文件，该配置文件授予特定管理能力，而无需访问所有内容。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 许可证的站点角色</p></th></tr><tr><td colspan="2"><p>具有这些站点角色的用户可从浏览器或 Tableau Mobile 中访问服务器。</p></td></tr><tr><td><p>服务器管理员</p></td><td><p>仅适用于 Tableau Server；不适用于 Tableau Cloud。</p><p>如果“Explorer”是在创建新的服务器管理员用户时在服务器上激活的最高许可证类型，则用户的站点角色是服务器管理员。但是，用户将不具备仅由“Creator”许可证提供的完整连接和发布能力。</p><p>利用“Explorer”许可证，服务器管理员对 Tableau Server 浏览器环境的配置设置、服务器上的所有站点、用户和组以及诸如项目、流程、数据源（包括连接信息）和工作簿等所有内容资产进行不受限制的访问。</p><p>但是，使用“Explorer”许可证，服务器管理员无法从浏览器连接到外部数据来创建新的数据源。他们可以从 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中制作或发布工作簿和数据源。关于发布，它们具有与“Explorer（可发布）”站点角色相同的能力。他们无法发布 Tableau Prep 流程。</p></td></tr><tr><td><p>站点管理员 Explorer</p></td><td><p>与站点管理员 Creator 具有相同的站点和用户配置访问权限，但无法从 Web 编辑环境中连接到外部数据或虚拟连接。</p><p>可连接到 Tableau 已发布数据源来创建新工作簿，以及编辑和保存现有工作簿。无法编辑和保存现有流程。无法发布 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer（可发布）</p></td><td><p>可以使用现有数据源从 Tableau Desktop 中发布新内容、浏览发布的视图并与之交互，以及使用所有交互功能。</p><p>在 Web 编辑环境中，可以编辑和保存现有工作簿。无法通过工作簿中嵌入的数据连接保存新的独立数据源，并且无法连接到外部数据或虚拟连接，或创建新的数据源。可以运行流程（如果被授予<span class="uicontrol">“运行流程”</span>权限）。无法编辑和保存现有流程。</p><p>可以为此站点角色授予管理员配置文件，该配置文件授予特定管理能力，而无需访问所有内容。</p></td></tr><tr><td><p>Explorer</p></td><td><p>可浏览发布的视图并与之交互。可订阅内容、创建数据驱动型通知、连接到 Tableau 已发布数据源并在 Web 制作环境中打开工作簿以进行临时查询，但无法保存其工作。无法连接到虚拟连接。无法发布或运行 Tableau Prep 流程，即使被授予<span class="uicontrol">“运行流程”</span>权限也是如此。无法编辑和保存现有流程。</p><p>可以为此站点角色授予管理员配置文件，该配置文件授予特定管理能力，而无需访问所有内容。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用“Viewer（查看者）”许可证的站点角色</p></th></tr><tr><td><p>Viewer（查看者）</p></td><td><p>可查看其他人创建的已发布视图，并可使用大多数交互功能。可以订阅视图并以图像或摘要数据形式下载。无法连接到数据；创建、编辑或发布内容；设置数据通知；或者被分配管理员配置文件。</p><p>有关特定能力的列表，请参见 <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/zh-cn/pricing/teams-orgs" target="_blank" title="链接将在新浏览器标签页中打开 Tableau 许可证定价页面">Tableau 定价页面</a>上的表格中的“<strong>Viewer</strong>（查看者）”列。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>其他站点角色</p></th></tr><tr><td><p>未许可</p></td><td><p>“未许可”用户无法登录到 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 或 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>。在以下情况下，会为用户分配“未许可”角色：</p><ul><li><p>您从 CSV 文件导入用户，并且这些用户的许可级别设置为未许可。</p></li><li><p>在添加或导入用户时达到了可用许可证的数量。</p></li><li><p>您删除了拥有站点内容的用户。用户将仍然拥有该内容，但无法对其进行任何操作。</p></li><li><p>产品密钥已过期。请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/license_refresh.htm" class="xref">刷新产品密钥的过期日期和属性</a>。</p></li></ul><p></p></td></tr></tbody></table>

## 谁能够发布内容

以下站点角色允许指定级别的发布访问权限。

- “服务器管理员（仅限 Tableau Server）”、“站点管理员 Creator”，以及“Creator”允许完全的连接和发布访问权限。
    
    这包括从 Tableau Desktop 和 Web 编辑环境中连接到数据以及发布新流程、新工作簿和新数据源。这些站点角色还允许编辑和保存现有已发布工作簿，或者将更新发布到现有数据源。
- “Explorer（可发布）”和“站点管理员 Explorer”具有受限的发布能力，如[允许每个站点角色所具有的一般能力](#site-role-capabilities-summary)中所述。
- “Explorer”、“Viewer（查看者）”、“只读”和“未许可”不允许发布。

## 站点角色和 Active Directory 导入及同步

从外部目录（如 Active Directory）导入用户时，可以指定站点角色。如果用户尚不是服务器上任何站点的成员，则会使用已分配的角色将该用户添加到站点。在同步外部目录中的组时，将通过“组 - 详细信息”页面上的“最低站点角色”设置应用站点角色。

**注意：**在用户和组同步的情况下，使用 LDAP 标识存储配置的 Tableau Server 与 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以无缝地与正确配置的 LDAP 目录解决方案配合使用。

如果用户在 Tableau Server 站点中已存在，则只有当在导入或同步过程中分配的站点角色在站点中为用户提供更多访问权限时，才会应用该站点角色。导入或同步 AD 用户和组可提升用户的站点角色，但不会使用户的站点角色降级。

如果用户已具有发布能力，则会保留该能力。

下表显示了导入时应用于站点角色的规则。

**注意：****“导入站点角色”**行缩写标题表示为导入指定的站点角色。**“当前站点角色”**列标题表示当前用户站点角色。表值表示生成的缩写站点角色。

- 站点管理员：SA
- 站点管理员 Creator：SC
- 站点管理员 Explorer：SE
- Creator：C
- Explorer：E
- Explorer（可发布）：EP
- Viewer（查看者）：V
- 未许可：U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">当前站点角色</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">导入站点角色</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>站点管理员 Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>站点管理员 Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer（可发布）</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer（查看者）</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>未许可</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>