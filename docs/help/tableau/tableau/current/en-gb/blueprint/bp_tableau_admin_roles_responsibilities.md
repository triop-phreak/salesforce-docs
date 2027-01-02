---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf14c4e173ffb30d31564c3ee301d4fea47572405135d88b5135c6dc964c5bc6
title: Measurement roles and responsibilities
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5459de0f6faccf5bfd5cd04f0e21953a5e78eb8434d1d4484de58276d2e655e7
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Skip to main content](#main-content)

# Measurement roles and responsibilities

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

During the initial planning stage, [Tableau project team roles and responsibilities](https://help.tableau.com/current/blueprint/en-gb/bp_project_team_roles_responsibilities.htm) were defined and assigned. Depending on the size of the organisation and deployment, measurement and monitoring responsibilities may be split across different teams.

At a minimum, you must have a Tableau Server administrator or a Tableau Cloud site administrator. If your organisation is just getting started with Tableau or the deployment size is small, a single person can fulfil the monitoring and measurement responsibilities, as well as the tasks to run the day-to-day operations of content organisation, permissions, and user and group management. In larger deployments, these roles typically focus on technical platform and Tableau Server or Tableau Cloud application monitoring only. For more information, see [Monitoring roles and responsibilities](https://help.tableau.com/current/blueprint/en-gb/bp_administrative_roles_responsibilities.htm).

When you begin to scale Tableau more broadly, it will be necessary to delegate the responsibility for measuring content utilisation, user engagement, adoption to other users who will have a better understanding of business goals, key metrics, and expected traffic and behaviours for their respective areas. The Tableau site administrator and project leader roles have scoped administrative responsibilities. Site administrators are scoped to the Tableau Server site level or Tableau Cloud site level, while project leaders are scoped to projects.

<table class="table--plain"><thead><tr><th><p>Tableau role</p></th><th><p>Measuring responsibilities</p></th></tr></thead><tbody><tr><td><p>Tableau Site Administrator</p></td><td><p>When sites are required to isolate a subset of users, groups and content in Tableau Server, Tableau Server Site Administrators use default and custom site-level administrative views to measure content and data source traffic, content performance and size, job status, direct and indirect user engagement and other behaviours such as login frequency and days since last login.</p><p>In Tableau Cloud, site administrators are the highest administrator role. Tableau Cloud site administrators use default administrative site-level views and Tableau Cloud Admin Insights to measure content and data source traffic, content performance and size, job status, direct and indirect user engagement, and other behaviours such as login frequency and days since last login.</p></td></tr><tr><td>Project Leader</td><td>The project leader setting provides a way to allow multiple users access to a project, its child projects, and all workbooks and data sources in those projects. A project leader does not have to be a project owner or administrator. Project leaders will use content created from Tableau Server insights or Tableau Cloud insights to measure content utilisation and user engagement for their respective projects.</td></tr></tbody></table>