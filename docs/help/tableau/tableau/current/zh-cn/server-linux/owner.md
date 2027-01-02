---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c504691a8b11fb8612e318af5b9f4adee1c026d468b9d467020899cbb8ce0d6
title: 管理内容所有权
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa8045d4560e25203e65984639937ae362e75d3ca481477ac3d0d0d0256f7a1
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[跳转到主要内容](#main-content)

# 管理内容所有权

在 Tableau Server 上发布数据源、工作簿或流程，或者创建项目时，您成为其_所有者_。内容所有者、具有适当站点角色的项目主管或管理员可以更改内容资产的所有权。在重新分配所有权后，原来的所有者将不具有与该项的特殊联系，并且他们能否访问该项由他们对于项目或该特定项的权限确定。

## 谁可以按内容类型更改所有权或被授予所有权

您能否更改所有权或能否向您授予所有权取决于您的权限以及您与内容资产的关系，如下表中所述。

**注意：**只有某些站点角色才具有完全项目主管访问权限。有关信息，请参见[项目级管理](https://help.tableau.com/current/server-linux/zh-cn/projects.htm#project-admin)。

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>内容资产类型</b></td><td><b>谁可以更改所有权</b></td><td><b>可以向谁授予所有权</b></td></tr><tr><td><p><strong>顶层项目</strong></p></td><td><ul><li>服务器管理员<sup>1</sup></li><li>站点管理员</li></ul></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer（可发布）</li></ul></td></tr><tr><td><p><strong>子（嵌套）项目</strong></p></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>项目所有者</li></ul></td><td><p>任何管理员或所有者（<i>不包括 <span class="mc-variable Variables.sku-explorer variable">Explorer</span></i> 和 <span class="mc-variable Variables.siterole-basic variable">Viewer（查看者）</span>）。</p></td></tr><tr><td><strong>工作簿和数据源</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>工作簿或数据源所有者</li><li>包含项的项目的项目主管或所有者</li></ul></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer（可发布）</li></ul></td></tr><tr><td><strong>指标</strong> (Tableau Cloud 的旧指标功能已于 2024 年 2 月停用，并将在 Tableau Server 版本 2024.2 中停用。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/metrics_create.htm">创建指标并排查其问题（已停用）</a>。)</td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>指标所有者</li><li>包含项的项目的项目主管或所有者</li></ul></td><td><p>站点的任何管理员或用户（<i>不包括 <span class="mc-variable Variables.sku-explorer variable">Explorer</span></i> 和 <span class="mc-variable Variables.siterole-basic variable">Viewer（查看者）</span>）。</p></td></tr><tr><td><strong>流程</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>流程所有者（2025.2 及更高版本）</li></ul></td><td><ul><li><p>服务器管理员</p></li><li><p>站点管理员</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>注意</b>：在 2025.1 和更低版本中，服务器管理员和站点管理员只能将所有者更改为自己。</p></td></tr><tr><td><strong>数据角色</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>数据角色所有者</li><li>包含项的项目的项目主管或所有者</li></ul></td><td><p>站点的任何管理员或用户（不包括 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 和 <span class="mc-variable Variables.siterole-basic variable">Viewer（查看者）</span>）。</p></td></tr><tr><td><strong>集合</strong></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>集合所有者</li></ul></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer（查看者）</span></li></ul></td></tr><tr><td><strong>虚拟连接</strong><sup>2</sup></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>虚拟连接所有者</li></ul></td><td><ul><li>服务器管理员</li><li>站点管理员</li><li>Creator</li></ul></td></tr></tbody></table>

1 “服务器管理员”站点角色仅适用于 Tableau Server；不适用于 Tableau Cloud。

2虚拟连接需要 Data Management。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。请注意，若要编辑虚拟连接，您必须拥有数据库凭据。

## 更改内容所有权的注意事项

- 在从 Tableau Server 中移除用户之前，请确保用户未拥有任何内容资产。
    - 如果用户确实拥有内容，您必须首先重新分配这些资产的所有权，然后才能删除用户。否则，这些用户的站点角色将设置为“未许可”，但不会删除用户，并且只有管理员才能对该内容执行特定操作。在将用户的站点角色设置为“未许可”或删除用户之前，请重新分配具有嵌入凭据的工作簿或数据源的所有权。
    - 如果更改包含嵌入式凭据的工作簿、数据源或流程的所有权以连接到基础数据，嵌入式凭据将被删除，您需要重新进行身份验证才能连接。
    
    **注意：**这不适用于使用托管密钥链的嵌入式凭据。在这些情况下，即使在所有权更改后也会保留凭据。
    
    与已发布数据源的连接使用原始流程所有者进行身份验证并根据其权限进行授权。新所有者将需要该数据源的必要读取/写入权限。否则，在尝试连接到数据源或写入数据源时，流程将失败。
    
    - 流程的输入或输出数据源的所有权可能也需要转让给新的所有者，或者可能需要更新其对数据源的权限。
    - 可通过在 Tableau Server 上编辑连接信息来更新嵌入式凭据。有关详细信息，请参见[编辑连接](https://help.tableau.com/current/server-linux/zh-cn/connections_modify.htm)。对于流程，您可以在 Tableau Prep Web 制作中打开和编辑流程，并使用新凭据重新发布流程。
- 您只能转让已发布流程的所有权。您无法更改流程草稿的所有权。
- 如果未将权限锁定到项目，请确保您为其授予所有权的用户了解您的权限准则，或者您在更改所有权时要考虑权限。在未锁定的项目中，内容所有者默认情况下可对其内容设置权限。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#LockProject)。
- 虽然可以将指标的所有者更改为具有 Viewer（查看者）或 Explorer 站点角色的用户，但不建议这样做，因为这样做会导致指标刷新挂起。刷新、覆盖或删除指标需要 Creator 或 Explorer（可发布）站点角色。

## 更改内容资源的所有者

1. 登录到 Tableau Server Web 环境，并从导航菜单中选择“探索”。
2. 导航到要分配给其他人的内容。
    - 如果要重新分配多个相同类型的内容（例如，多个工作簿），请从下拉菜单中选择内容类型。
    - 如果要重新分配同一项目内的多个项，请导航到该项目。
        
        如果您不确定何处查找子项目，请显示筛选器，并选择“ 显示所有项目”。
    - 如果要重新分配具有相同所有者的多个内容项，请在“用户”页面中查找用户。
3. 选择要重新分配的项，然后选择“操作”\>**“更改所有者”**。
    
    您看到的其他菜单命令将取决于内容类型。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/owner_wkbks_change.png)
4. 键入用户的名称或从列表中选择用户。
    
    ![用于更改所选工作簿和流程的所有者的表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/owner_change_256.png)
5. 选择**“更改所有者”**。