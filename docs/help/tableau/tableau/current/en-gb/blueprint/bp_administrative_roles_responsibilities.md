---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ee6cd01ecc75ee655ce9b0ae55c67c403154cabc2455f582c5995d114d5de73
title: Monitoring roles and responsibilities
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ec838b9112e8ce89f5fed2d71ec3e9b673640433dc7b8c3d880115b157ae8ca
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Skip to main content](#main-content)

# Monitoring roles and responsibilities

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

During the initial planning stage, [Tableau project team roles and responsibilities](https://help.tableau.com/current/blueprint/en-gb/bp_project_team_roles_responsibilities.htm) were defined and assigned. These same roles will have specific monitoring responsibilities for their respective technology areas. At a minimum, you must have a Tableau Server administrator or a Tableau Cloud site administrator.

<table class="table--plain"><thead><tr><th><p>Tableau admin role</p></th><th><p>Monitoring responsibilities</p></th></tr></thead><tbody><tr><td><p>Tableau Server Administrator</p></td><td><p>The Tableau Server administrator monitors overall server health including server usage patterns, process status (up/down/failover), job status (success/failure), disk drive space and stale content. <br></p></td></tr><tr><td><p>Tableau Cloud site administrator</p></td><td><p>Tableau Cloud Site Administrators monitor licence provisioning, usage patterns, Tableau Bridge activity, job status (success/failure), space usage and stale content.</p></td></tr></tbody></table>

Depending on the size of the organisation and the degree of specialisation for a particular role, the external-to-Tableau monitoring responsibilities may be centralised or split across different teams. You may find that each of the organisational roles listed below equates to one person in a large organisation, while more than one person may serve different roles in smaller organisations. What is most important is that each role monitors their respective area, rather than the number of people.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Role name</p></th><th><p>Monitoring responsibilities</p></th></tr></thead><tbody><tr><td><p>Systems Administrator</p></td><td><p>The Systems Administrator monitors Tableau Server infrastructure and resource utilisation (processor, memory, disk) or Tableau Bridge pool availability and activity. <br></p></td></tr><tr><td><p>Database Administrator</p></td><td><p>The database administrator monitors the database infrastructure for resource utilisation and assists with modelling, structuring and optimising sources of data that connect to Tableau.<br></p></td></tr><tr><td><p>Security &amp; Compliance Administrator</p></td><td><p>The Security &amp; Compliance Officer monitors for compliance with company security and data security policies and external regulatory requirements such as accounts/passwords and PII.</p></td></tr><tr><td><p>Network Administrator</p></td><td><p>The network administrator monitors network communications and connectivity, including SSL, VPN, Tableau Bridge and mobile networking to access Tableau.</p></td></tr><tr><td><p>Client Administrator</p></td><td><p>The Client Administrator monitors client software installation including versions and database drivers, including <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile and Tableau Bridge.</p></td></tr><tr><td><p>Mobile administrator</p></td><td><p>The mobile administrator monitors Tableau Mobile app installation, utilisation and versions.</p></td></tr></tbody></table>

Regardless of the deployment size, performance is a shared responsibility among administrators and users. This makes both monitoring and measurement equally important for overall success.

- For Tableau Server, a systems administrator may be responsible for the hardware and operating system only using enterprise monitoring platforms, while Tableau Server administrators will monitor the health of Tableau Server and track key application metrics. Tableau Server site administrators or project leaders will measure content metrics in their respective site(s) or project(s), which can have a significant impact on system performance and stability. Until content and engagement measurement responsibilities are delegated to site administrators or project leaders, these metrics should be monitored and measured by the Tableau Server administrator.
- For Tableau Cloud, the Tableau Cloud site administrator will monitor application-level metrics. Site administrators or project leaders will measure content metrics in their respective site(s) or project(s) by enabling Admin Insights and delegating responsibilities. Until content and engagement measurement responsibilities are delegated to project leaders, these metrics should be monitored and measured by the Tableau Cloud site administrator.

For more information on content and engagement metrics, see [Measurement of Tableau user engagement and adoption](https://help.tableau.com/current/blueprint/en-gb/bp_measure_user_engagement.htm).