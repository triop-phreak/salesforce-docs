---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96d0d36ee5b5d45997f742ebedbeb278ba311b2ae997affaa48b2c910ac080a6
title: Tableau Project Team Roles and Responsibilities
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_project_team_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_project_team_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71b8f89f1bf3a2b64c561180cf173bf4002d2ca816ff26e365be7c946ebd3679
description: Blueprint overview of the cross-functional project team roles across IT, admins, and content creators.
---
[Skip to main content](#main-content)

# Tableau Project Team Roles and Responsibilities

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

The cross-functional project team includes IT/BI Professionals, Tableau administrators, and selected Content Creators (Data Stewards and Content Creators). The cross-functional project team is focused on the following:

- Establish and maintain the analytics practice, which includes defining [Tableau Governance](https://help.tableau.com/current/blueprint/en-us/bp_governance.htm) processes, policies, and guidelines.
- Define roles and responsibilities for managing the organization's data in compliance with business and/or regulatory requirements.
- Plan and execute the Tableau deployment and implement the organization's vision for modern analytics.
- Review policies and procedures periodically to adapt to and evolve with changing business needs.

Depending on the size of the organization and the degree of specialization for a particular role, you may find that each of the roles listed below equates to one person in a large organization, while more than one person may serve different roles in smaller organizations. What is most important is that each role is filled at the time it's needed—rather than the number of people on the project team. The diagram below shows where the project team roles may sit in an organizational hierarchy (in larger deployments, community leaders may reside in each of the lines of business).

![A hierarchical organizational chart visually represents where project team roles may sit in a company's reporting structure.](/tableau/current/en-us/blueprint/en-us/Img/bp_project_team_roles_responsibilities.png)

Note: Tableau Server and Tableau Cloud both support multi-tenancy. Tableau Server Administrators can create sites for segregating users and content and delegating responsibilities for administrative tasks and designate Site Administrators for scoped administration to the site-level. Tableau Cloud Site Administrators manage site settings, create projects for organizing content. and delegate responsibilities for administrative tasks.

## IT/BI Professional Roles

The IT/BI professional roles are collectively responsible for integrating Tableau with your enterprise architecture and making data available in a secure, governed manner to Tableau users. Whether IT and Analytics departments are combined or separate may vary from company to company. Their involvement is critical to planning, installation, configuration, and ongoing management and monitoring of the deployment.

Initially, meetings should be held weekly or every other week to plan and track the progress of the deployment with the full project team. After an operational routine is achieved, meetings can transition to lesser frequency unless you are planning for upgrades, scaling server infrastructure, or integrating with other systems.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>IT/BI Professional Role</p>
                            </th>
                            <th>
                                <p>Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Analytics Director or <br>IT Service Owner</p>
                            </td>
                            <td>
                                <p>The Analytics Director owns the use of Tableau, including placement and fit of analytics within the organization, alignment with strategic initiatives, and user enablement and adoption.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Enterprise Architect</p>
                            </td>
                            <td>
                                <p>The Enterprise Architect identifies technical requirements and integrates Tableau with enterprise architecture standards.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Security &amp; Compliance Administrator</p>
                            </td>
                            <td>
                                <p>The Security &amp; Compliance Officer ensures the company complies with its internal security and data security policies and external regulatory requirements.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Database Administrator</p>
                            </td>
                            <td>
                                <p>The Database Administrator is responsible for the administration, monitoring, maintenance, and security of databases in the organization. Coordinating with data engineers and data stewards, the DBA will provide data access and assist with modeling, structuring, and optimizing sources of data that connect to Tableau.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Systems Administrator</p>
                            </td>
                            <td>
                                <p>The Systems Administrator installs, configures, manages, and maintains the hardware and operating system on which the Tableau Server or Tableau Bridge is installed in the data center or the cloud, while enforcing company policies in compliance with business and technology strategy.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Network Administrator</p>
                            </td>
                            <td>
                                <p>The Network Administrator maintains network communications and connectivity, including SSL, VPN, Tableau Bridge, and mobile networking to access Tableau Server or Tableau Cloud.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Client Administrator</p>
                            </td>
                            <td>
                                <p>The Client Administrator installs and configures client software including database drivers, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile, and Tableau Bridge.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Project Manager</p>
                            </td>
                            <td>
                                <p>The Project Manager ensures that the project is delivered on time and within budget by effectively staffing and managing relationships with a wide range of groups, allocating and utilizing resources in an efficient manner, and maintaining a cooperative, motivated and successful team.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Community Leader</p>
                            </td>
                            <td>
                                <p>The Community Leader coordinates efforts related to user enablement, including support resources, engagement events, connecting users within your company, and analytics evangelism. </p>
                                <p>Note: Not all organizations will have a dedicated position for these responsibilities.<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Administrator Roles

Tableau Server Administrators are responsible for the operation of the server application, while Tableau Site Administrators are responsible for their respective site(s), permissions, content, and users, [when sites are used](https://help.tableau.com/current/server/en-us/sites_intro.htm).

Initially, weekly or biweekly meetings should be held to track the progress of the deployment, content utilization, and user engagement with the full project team. After an operational routine is achieved, administrator meetings can transition to monthly unless you are planning for upgrades, changing or scaling the infrastructure, or enabling new functionality, such as mobile, advanced analytics, or extensible features.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Administrator Role</p>
                            </th>
                            <th>
                                <p>Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau Server Administrator</p>
                            </td>
                            <td>
                                <p>The Server Administrator has full access to Tableau Server settings, all sites on the server, users and groups, and all content assets, such as projects, data sources, and workbooks to monitor and maintain overall server health. </p>
                                <p>&nbsp;</p>
                                <p>KPIs for Tableau Server Administrators are outlined in <a href="https://help.tableau.com/current/blueprint/en-us/bp_monitoring.htm" class="xref">Tableau Monitoring</a>.<br><br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Site Administrator</p>
                            </td>
                            <td>
                                <p>In Tableau Server, Tableau Site Administrators create and manage the site's users and groups, create projects to organize content on the site, and assign permissions to allow users (groups)&nbsp;to access the content. They also promote and certify content and measure the use of analytics within their site.</p>
                                <p>In Tableau Cloud, Site Administrators are the highest administrator role. They manage site settings, create projects for organizing content, and delegate responsibilities for administrative tasks. They also promote and certify content and measure the use of analytics within their site.</p>
                                <p>&nbsp;</p>
                                <p>KPIs for Tableau Site Administrators are outlined in <a href="https://help.tableau.com/current/blueprint/en-us/bp_measure_user_engagement.htm" class="xref">Measurement of Tableau User Engagement and Adoption</a>.</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Content Creator Roles

Content creators include Data Stewards and Content Authors. It is important that the individuals who are selected for the project team have a good understanding of their business domain and data, as well as provide meaningful contributions to the development of organizational policies and procedures. The content creators identified on the project team are known as Tableau Champions. For more information, see [Tableau Support Processes](https://help.tableau.com/current/blueprint/en-us/bp_support_processes.htm).

During the initial deployment, data stewards and content authors should create certified data sources and relevant workbooks for content consumers to use at launch. Any bottlenecks or issues raised by this group should be shared with the full project team and/or executive governing body for consideration and resolution, depending on the stage of the deployment.

Initially, weekly, or biweekly meetings should be held to track the progress of the deployment, content utilization, and user engagement with the full project team. Weekly meetings for content creators should be held for sharing best practices, planning, and tracking the creation of content, workflow design, and content utilization metrics. After an operational routine is achieved, meetings can transition to a monthly cadence unless you are testing upgrades or enabling new functionality, such as mobile, advanced analytics, or extensible features.  

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Content Creator Role</p>
                            </th>
                            <th>
                                <p>Responsibilities</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Data Stewards</p>
                            </td>
                            <td>
                                <p>Data Stewards understand the business domain and the interaction of business processes with analytics. A Data Steward ensures that there are documented procedures and guidelines for data access and use and will work with the Database Administrator and/or Data Engineers to plan and execute an enterprise-wide data governance and compliance policy. Data Stewards should have a Tableau Creator license.<br><br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Content Authors</p>
                            </td>
                            <td>
                                <p>Content Authors create and publish dashboards and/or data sources. They will also be a resource for others ramping up their Tableau skills. Content Authors should have a Tableau Creator license.<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>