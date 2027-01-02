---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a407a0910be1cfda136c46f4136a17bcf1b49d3dd9d9edf18f7976e6b0244345
title: 测量角色和职责
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 595998f93553f042e7e6b2f53082e40a01e5b1a9c5e68b33a2ee97c71f5615c1
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[跳转到主要内容](#main-content)

# 测量角色和职责

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

在初始规划阶段，制定并分配了 [Tableau 项目团队角色和职责](https://help.tableau.com/current/blueprint/zh-cn/bp_project_team_roles_responsibilities.htm)。根据组织和部署的规模，测量和监视的职责可拆分到不同的团队。

您至少须有一名 Tableau Server 管理员或 Tableau Cloud 站点管理员。如果您的组织刚开始使用 Tableau 或者部署规模较小，只需一个人即可履行监视和测量职责，同时执行相关任务来开展内容组织、权限以及用户和群组管理方面的日常运营。在规模较大的部署中，这些角色通常只专注于监视技术平台以及 Tableau Server 或 Tableau Cloud 应用程序。有关更多信息，请参阅[监视角色及职责](https://help.tableau.com/current/blueprint/zh-cn/bp_administrative_roles_responsibilities.htm)。

当您开始向更大的范围扩展 Tableau 时，则需要将测量内容利用率、用户参与度和采用率的职责委派给其他用户，而且这些用户需要深谙他们所在领域的业务目标、关键指标以及预期具备的流量和行为。Tableau 站点管理员和项目主管角色均拥有明确界定的管理职责。站点管理员的职责限定在 Tableau Server 站点级别或 Tableau Cloud 站点级别，而项目主管的职责则限定在项目级别。

<table class="table--plain"><thead><tr><th><p>Tableau 角色</p></th><th><p>测量职责</p></th></tr></thead><tbody><tr><td><p>Tableau 站点管理员</p></td><td><p>当站点需要隔离出 Tableau Server 中的一部分用户、群组和内容时，Tableau Server 站点管理员应使用默认和自定义的站点级管理视图来测量内容和数据源流量、内容性能和规模、作业状态、直接和间接的用户参与度，以及其他行为（例如登录频率和自上次登录以来经过的天数）。</p><p>在 Tableau Cloud 中，站点管理员是最高级别的管理员角色。Tableau Cloud 站点管理员应使用默认管理站点级视图和 Tableau Cloud 在线管理见解来测量内容和数据源流量、内容性能和规模、作业状态、直接和间接的用户参与度，以及其他行为（例如登录频率和自上次登录以来经过的天数）。</p></td></tr><tr><td>项目主管</td><td>项目主管设置可以让多位用户可以访问同一项目、该项目的子项目以及这些项目中的所有工作簿和数据源。项目主管不必是项目所有者或管理员。项目主管将使用通过 Tableau Server Insights 或 Tableau Cloud Insights 创建的内容来测量相应项目的内容利用率和用户参与度。</td></tr></tbody></table>