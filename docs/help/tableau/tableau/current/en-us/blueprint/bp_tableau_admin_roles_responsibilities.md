---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0361fb55b3800f4a8cc43b04003384cb4592991df10c80c30d08fca0698a348
title: Measurement Roles and Responsibilities
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3879e001f5c2b2bd1ee002045b70136ec7773894fcb126a60ec27619d0a60f68
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Skip to main content](#main-content)

# Measurement Roles and Responsibilities

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

During the initial planning stage, [Tableau Project Team Roles and Responsibilities](https://help.tableau.com/current/blueprint/en-us/bp_project_team_roles_responsibilities.htm) were defined and assigned. Depending on the size of the organization and deployment, measurement and monitoring responsibilities may be split across different teams.

At a minimum, you must have a Tableau Server Administrator or a Tableau Cloud Site Administrator. If your organization is just getting started with Tableau or the deployment size is small, a single person can fulfill the monitoring and measurement responsibilities, as well as the tasks to run the day-to-day operations of content organization, permissions, and user and group management. In larger deployments, these roles typically focus on technical platform and Tableau Server or Tableau Cloud application monitoring only. For more information, see [Monitoring Roles and Responsibilities](https://help.tableau.com/current/blueprint/en-us/bp_administrative_roles_responsibilities.htm).

When you begin to scale Tableau more broadly, it will be necessary to delegate the responsibility for measuring content utilization, user engagement, adoption to other users who will have a better understanding of business goals, key metrics, and expected traffic and behaviors for their respective areas. The Tableau Site Administrator and Project Leader roles have scoped administrative responsibilities. Site Administrators are scoped to the Tableau Server site level or Tableau Cloud site level, while Project Leaders are scoped to projects.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Tableau Role</p>
                            </th>
                            <th>
                                <p>Measuring Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau Site Administrator</p>
                            </td>
                            <td>
                                <p>When sites are required to isolate a subset of users, groups, and content in Tableau Server,  Tableau Server Site Administrators use default and custom site-level administrative views to measure content and data source traffic, content performance and size, job status, direct and indirect user engagement, and other behaviors such as login frequency and days since last login. </p>
                                <p>In Tableau Cloud, Site Administrators are the highest administrator role. Tableau Cloud Site Administrators use default administrative site-level views and Tableau Cloud Admin Insights to measure content and data source traffic, content performance and size, job status, direct and indirect user engagement, and other behaviors such as login frequency and days since last login.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Project Leader</td>
                            <td>The Project Leader setting provides a way to allow multiple users access to a project, its child projects, and all workbooks and data sources in those projects.

A project leader does not have to be a project owner or administrator. Project Leaders will use content created from Tableau Server Insights or Tableau Cloud Insights to measure content utilization and user engagement for their respective projects.</td>
                        </tr>
                    </tbody>
                </table>