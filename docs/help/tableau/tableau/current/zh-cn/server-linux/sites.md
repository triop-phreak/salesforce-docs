---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b76799ca2758a829475ec4531e98aa172fc07f2ab8018a0f11ead633a400ddf
title: 什么是站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51eb320702ee343b05e2c3cc2cc77be1f3036ed8577f0b24684d05bb4aabf565
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[跳转到主要内容](#main-content)

# 什么是站点

您可能习惯于使用_站点_一词来表示“连接的计算机集合”，或者用作“网站”的简写形式。用 Tableau 的话说，我们使用站点来表示用户、组以及与任何其他组隔离的内容（工作簿、数据源）及相同 Tableau Server 实例上的内容的集合。另一种说法就是，Tableau Server 允许服务器管理员为多个用户和内容集在服务器上创建站点，从而支持多租户。

将逐个站点发布、访问和管理所有服务器内容。每个站点都有自己的 URL 和自己的用户集（尽管每个服务器用户都可以添加到多个站点中）。每个站点的内容（项目、工作簿和数据源）与其他站点上的内容完全隔离。

如果您是 Tableau Server 部署上的服务器管理员，您可以在[站点概述](https://help.tableau.com/current/server/zh-cn/sites_intro.htm "在新浏览器选项卡中打开主题")的“**管理服务器**”部分中详细了解站点、何时使用站点（与项目）以及更多信息。

**注意：**本文与在 Tableau Server 部署上配置站点相关。对于 Tableau Cloud，请参见[站点管理员角色和任务](https://help.tableau.com/current/online/zh-cn/to_site_startup.htm "在新浏览器标签页中打开 Tableau Cloud 帮助。")。

## 站点管理员任务

“服务器管理员”站点角色为用户提供对整个 Tableau Server 部署的无限制访问权限，而“站点管理员”站点角色则为用户提供在站点级别的无限制或极小限制访问权限。“站点管理员 Creator”和“站点管理员 Explorer”的差异在于数据连接的级别和发布访问权限。这两个站点角色都允许管理站点本身以及管理站点用户。有关详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。

尽管服务器管理员可同时在服务器和站点级别工作，但我们对这两个级别的任务进行了区分。站点管理员通常负责创建和维护框架，利用该框架，组织中的 Tableau 用户可以发布、共享、管理和连接到数据源及工作簿。在此脉络中，站点管理员任务包括以下任何一项（并且两个站点角色都允许此访问权限级别）：

- 创建项目层次结构以组织站点的数据源和工作簿。
    
    此任务可能包括将项目级管理委派给项目主管。
- 创建组，并分配允许用户仅访问其所需内容的权限。
- 添加和移除用户，分配其站点角色。
    
    这在站点上是默认允许的；但是，服务器管理员可能会将此访问权限仅限制在服务器级别。
- 管理站点的数据提取和订阅计划。
- 监视站点活动。

有关服务器管理员和站点管理员的区别的详细信息，请参见[管理员级别站点访问权限](https://help.tableau.com/current/server-linux/zh-cn/sites_intro.htm#admin-access-sites)中的“**管理服务器**”部分。

## 您的站点设置步骤

下表显示了用于设置站点的非严格步骤顺序，以及您可从中获取详细信息的相关主题的链接。您可以按照对您有意义的任何顺序完成步骤。

但是，在执行这些步骤来配置站点之前，建议花一些时间来阅读此部分中的文章，了解站点身份验证、站点角色、项目和权限。理想情况下，请记录您的项目、组和总体权限策略的计划。然后设置一些项目并设置一组初步用户，在添加其余用户之前测试计划并解决问题。在您的用户使用该站点之后，您可以更改许多站点设置，但是请尝试以尽量减少后期制作更改为意图。

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 33%;"><col style="width: 67%;"></colgroup><tbody><tr><td><p><strong>规划</strong></p></td><td><p>对此表上面的建议进行补充，在<a href="https://help.tableau.com/current/server-linux/zh-cn/site_admin_planning.htm" class="xref">计划站点</a>中大致了解站点组件是如何协同工作的。</p></td></tr><tr><td><strong>配置站点权限</strong></td><td><p>与服务器管理员合作确定用户如何登录到站点，并相应地配置站点。</p><p>举例来说，如果服务器配置为使用 SAML 进行单点登录，您可能还需要在站点级别配置 SAML 身份验证。</p></td></tr><tr><td><strong>创建项目和权限结构</strong></td><td><p>项目可帮助您高效地组织内容、委派项目级别内容管理并管理权限。若要开始操作，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/projects.htm" class="xref">使用项目管理内容访问权限</a>。</p></td></tr><tr><td><strong>添加用户</strong><p>&nbsp;</p></td><td><p>确定可登录到站点的用户。请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/sites_addusers.htm" class="xref">向站点添加用户</a>。</p></td></tr><tr><td><strong>使数据进入 <span class="mc-variable Variables.ProductName variable">Tableau Server</span></strong></td><td><p>创建项目和权限结构之后，请将用于发布和管理已审核数据源的已批准用户指派给站点上的相应项目。</p><p>在某些组织中，人们担任多个 Tableau 角色。站点管理员通常也是数据专员。也就是说，他们创建、发布和管理 Tableau 数据连接。如果您是这种情况，请确保您分配有“站点管理员 Creator”站点角色。</p><p>内容发布到站点后，您可以维护连接信息（凭据、访问令牌）和刷新计划。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/schedule_add.htm" class="xref">按计划刷新数据</a>。</p></td></tr><tr><td><strong>分析站点使用情况和性能</strong><p>&nbsp;</p></td><td><p>监视使用情况、性能和其他指标。请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/adminview.htm" class="xref">管理视图 </a>。</p></td></tr></tbody></table>