---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f58dc39c5d314b1ea42e9cdd6a092136a637ffc541863f83759deb5553a421fe
title: Monitoring Roles and Responsibilities
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd7450b7cfae8a1256fb8ecf9f2a38de13e88ab5ed979a08641f042f4050fef2
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Skip to main content](#main-content)

# Monitoring Roles and Responsibilities

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

During the initial planning stage, [Tableau Project Team Roles and Responsibilities](https://help.tableau.com/current/blueprint/en-us/bp_project_team_roles_responsibilities.htm) were defined and assigned. These same roles will have specific monitoring responsibilities for their respective technology areas. At a minimum, you must have a Tableau Server Administrator or a Tableau Cloud Site Administrator.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Tableau Admin Role</p>
                            </th>
                            <th>
                                <p>Monitoring Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau Server Administrator</p>
                            </td>
                            <td>
                                <p>The Tableau Server Administrator monitors overall server health including server usage patterns, process status (up/down/failover), job status (success/failure), disk drive space, and stale content. <br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Cloud Site Administrator</p>
                            </td>
                            <td>
                                <p>Tableau Cloud Site Administrators monitor license provisioning, usage patterns, Tableau Bridge activity, job status (success/failure), space usage, and  stale content.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Depending on the size of the organization and the degree of specialization for a particular role, the external-to-Tableau monitoring responsibilities may be centralized or split across different teams. You may find that each of the organizational roles listed below equates to one person in a large organization, while more than one person may serve different roles in smaller organizations. What is most important is that each role monitors their respective area, rather than the number of people.

<table class="table--plain">
                    <colgroup><col style="width: 130px;">
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>
                                <p>Role Name</p>
                            </th>
                            <th>
                                <p>Monitoring Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Systems Administrator</p>
                            </td>
                            <td>
                                <p>The Systems Administrator monitors Tableau Server infrastructure and resource utilization (processor, memory, disk)  or Tableau Bridge pool availability and activity. <br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Database Administrator</p>
                            </td>
                            <td>
                                <p>The Database Administrator monitors the database infrastructure for resource utilization and assists with modeling, structuring, and optimizing sources of data that connect to Tableau.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Security &amp; Compliance Administrator</p>
                            </td>
                            <td>
                                <p>The Security &amp; Compliance Officer monitors for compliance with company security and data security policies and external  regulatory requirements such as accounts/passwords and PII.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Network Administrator</p>
                            </td>
                            <td>
                                <p>The Network Administrator monitors network communications and connectivity, including SSL, VPN, Tableau Bridge, and mobile networking to access Tableau.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Client Administrator</p>
                            </td>
                            <td>
                                <p>The Client Administrator monitors client software installation  including versions, database drivers, including <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile, and Tableau Bridge.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Mobile Administrator</p>
                            </td>
                            <td>
                                <p>The Mobile Administrator monitors Tableau Mobile app installation, utilization, and versions.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Regardless of the deployment size, performance is a shared responsibility among administrators and users. This makes both monitoring and measurement equally important for overall success.

- For Tableau Server, a Systems Administrator may be responsible for the hardware and operating system only using enterprise monitoring platforms, while Tableau Server Administrators will monitor the health of Tableau Server and track key application metrics. Tableau Server Site Administrators or Project Leaders will measure content metrics in their respective site(s) or project(s), which can have significant impact on system performance and stability. Until content and engagement measurement responsibilities are delegated to Site Administrators or Project Leaders, these metrics should be monitored and measured by the Tableau Server Administrator.
- For Tableau Cloud, the Tableau Cloud Site Administrator will monitor application-level metrics. Site Administrators or Project Leaders will measure content metrics in their respective site(s) or project(s) by enabling Admin Insights and delegating responsibilities. Until content and engagement measurement responsibilities are delegated to Project Leaders, these metrics should be monitored and measured by the Tableau Cloud Site Administrator.

For more information on content and engagement metrics, see [Measurement of Tableau User Engagement and Adoption](https://help.tableau.com/current/blueprint/en-us/bp_measure_user_engagement.htm).