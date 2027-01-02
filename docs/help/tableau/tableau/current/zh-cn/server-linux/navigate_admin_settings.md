---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa494c3f373e6b6da282849e3ba19cf0ca95860420c7c843136eb722771a0dd9
title: 在 Tableau Web 环境的管理区域中导航
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 488acc219d40ea7ba26f82094e465b1f0e9c05695e3e0cef1f75d339d033dc64
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[跳转到主要内容](#main-content)

# 在 Tableau Web 环境的管理区域中导航

作为 Tableau Server 或 Tableau Cloud 的管理员，您可以访问其他用户无法访问的管理设置来配置站点、用户、项目以及执行其他内容相关任务。

本文中的设置涉及 Tableau Web 环境。拥有适当凭据的 Tableau Server 管理员还可以使用 TSM Web 环境更改服务器设置，例如处理器、缓存、身份验证、分布式部署以及相关配置。有关信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)。

如果要查找用于管理已发布内容的设置，请参见 Tableau 用户帮助中的[在 Web 上导航 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm) 和[管理 Web 内容](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm)。

## 基于站点角色和站点数的访问权限

您登录到 Tableau Server 或 Tableau Cloud 时看到的菜单取决于以下条件：

- 您是站点管理员还是服务器管理员。
    
    Tableau Cloud 和 Tableau Server 上提供了站点管理员访问权限。服务器管理员访问权限仅在 Tableau Server 上提供。
- 您是仅具有一个站点的访问权限还是具有多个站点的访问权限。

### 服务器管理员

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>在<strong>单站点</strong>服务器上，站点选择器不会出现，所有其他菜单均相同。</p></td><td><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>在<strong>多站点</strong>环境中，您可以利用左侧的菜单来修改特定站点或所有站点，或者配置用户、组、计划、任务和服务器设置。</p><p>若要访问影响所有站点的服务器管理员设置，请通过单击当前站点名称旁边的箭头打开站点菜单，然后选择<span class="uicontrol">“管理所有站点”</span>。</p><p><span class="uicontrol">“内容”</span>和<span class="uicontrol">“组”</span>选项卡将消失，并且站点菜单文本将变为<span class="uicontrol">“所有站点”</span>，让您知道您在管理服务器范围的设置，并且像<span class="uicontrol">“服务器状态”</span>这样的选项将反映服务器范围视图。</p><p>若要返回到站点管理菜单，请选择<span class="uicontrol">“所有站点”</span>，然后选择要管理的站点。</p></td><td><p><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/gs_ms_serveradmin_site.png" alt="没有站点选择器的单站点服务器菜单。"> <img src="https://help.tableau.com/current/server-linux/zh-cn/Img/gs_ms_srvadmin_manage.png" alt="显示“管理所有站点”选定选项的站点菜单。"> <img alt="" src="https://help.tableau.com/current/server-linux/zh-cn/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### 站点管理员

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>如果您的 Tableau Cloud 或 Tableau Server 的站点管理员，并且具有多个站点的访问权限，您将看到用于选择要管理的站点的菜单，用于该站点的内容、用户、组、计划和任务的菜单，以及用于监视站点状态的菜单。</p><p>站点选择器将显示当前站点的名称。若要转到另一个站点，请选择站点菜单，然后选择站点名称。</p><p>如果您只有一个站点的访问权限，则站点选择器不会出现，但所有其他菜单均相同。</p></td><td><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/gs_ms_siteadmin_contentpage.png" alt="带有可供访问站点的站点选择器的多站点菜单。"></td></tr></tbody></table>

## 服务器管理员任务

服务器管理员（仅 Tableau Server Enterprise 附带）可执行以下操作：

- 监视服务器状态和活动。
- 生成日志文件。
- 添加站点和编辑站点设置。只有服务器管理员才能向服务器中添加站点。
- 向服务器中添加用户，以及为站点分配用户。
- 添加和管理站点组。
- 添加用户或从[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)中移除用户。

若要仅管理特定站点的设置，您必须首先导航到该站点。在每个站点内，您可以执行以下操作：

- 管理内容：创建项目、将内容从一个项目转移到另一个项目、分配权限、更改内容资源的所有权，等等。
- 管理数据提取刷新和订阅计划。
- 监视站点活动，以及记录工作簿性能指标。
- 管理用户发布的内容的存储空间限制。
- 允许 Web 制作。
- 启用修订历史记录。
- 允许站点管理员添加和移除用户。
- 设置站点可为每种许可证类型（Creator、Explorer、Viewer（查看者））使用的最大许可证数。
- 允许用户订阅工作簿和视图，并允许内容所有者为其他人订阅工作簿和视图。
- 为收藏夹启用脱机快照（仅限 iOS）。

## 站点管理员任务

Tableau Cloud 或 Tableau Server 上的站点管理员可执行以下任务：

- 管理内容：创建项目、将内容从一个项目转移到另一个项目、分配权限、更改内容资源的所有权，等等。
- 查看、管理并手动运行数据提取刷新和订阅计划。
- 添加和管理站点用户（如果服务器管理员允许；请参见[站点设置参考](https://help.tableau.com/current/server-linux/zh-cn/sites_add.htm)）。
- 添加和管理站点组。
- 监视站点活动。