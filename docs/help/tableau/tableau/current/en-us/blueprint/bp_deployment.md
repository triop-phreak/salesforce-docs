---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fff430b0a463dd0f7ee1f2b8b7118e1194c29262153823f650ec38aedb40241
title: Tableau Deployment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5912fe94370f701612b02348a865e4cc40a6edc3fd69a3d855a30af676544103
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Skip to main content](#main-content)

# Tableau Deployment

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Prioritizing data and analytics couldn't come at a better time. Your company, no matter what size, is already collecting data and most likely analyzing just a portion of it to solve business problems, gain competitive advantages, and drive enterprise transformation. With the explosive growth of enterprise data, database technologies, and the high demand for analytical skills, today's most effective IT organizations have shifted their focus to enabling self-service by deploying and operating Tableau at scale, as well as organizing, orchestrating, and unifying disparate sources of data for business users and experts alike to author and consume content.

Tableau prioritizes choice in flexibility to fit, rather than dictate, your enterprise architecture. Tableau Server and Tableau Cloud leverage your existing technology investments and integrate into your IT infrastructure to provide a self-service, modern analytics platform for your users. With on-premises, cloud, and hosted options, there is a version of Tableau to match your requirements. Below is a comparison of the three types:

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <td>Type</td>
                            <td>Pros</td>
                            <td>Cons </td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Tableau Server - 
On Premises
</td>
                            <td>
                                <p>Full control of hardware and software	</p>
                                <p>Infrastructure and data remain behind your firewall
</p>
                            </td>
                            <td>
                                <p>Need dedicated administrators to manage hardware and software
</p>
                                <p>	Additional infrastructure needed to access off-network (mobile, external)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Server - 
Public Cloud (IaaS)
</td>
                            <td>
                                <p>Full control of software on managed hardware</p>
                                <p>Puts infrastructure in same place as data (for migration to cloud)</p>
                                <p>Flexibility to spin up/down hardware as needed
</p>
                            </td>
                            <td>
                                <p>Need dedicated administrators to manage software
</p>
                                <p>Additional infrastructure needed to access off-network (mobile, external)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud (SaaS)</td>
                            <td>
                                <p>Fully hosted solution (hardware, software upgrades)</p>
                                <p>	Fast to deploy
</p>
                                <p>Easy for external audience to access
</p>
                            </td>
                            <td>
                                <p>Single-site in multi-tenant environment
</p>
                                <p>Cubes are not supported</p>
                                <p>No guest account access
</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

During the discovery stage, IT completed the [Tableau Enterprise Architecture Survey](https://help.tableau.com/current/blueprint/en-us/bp_enterprise_architecture.htm) for the corresponding deployment type and collected the [Tableau Data and Analytics Survey](https://help.tableau.com/current/blueprint/en-us/bp_data_analytics_survey.htm) from departments and teams within your organization. The Enterprise Architecture Survey helps you identify your enterprise standards and processes for technology and platforms that you will integrate with Tableau.

Depending on your organizational roles and responsibilities, Tableau Server should be installed by a systems administrator and the designated Tableau Server Administrator in coordination with the appropriate IT roles. For Tableau Cloud, you will integrate with your existing technology and configure the site settings. The Data & Analytics Survey, completed by business teams, identifies and prioritizes data use cases, audience size, and users. You will use the information collected in both surveys to plan your deployment strategy, including sizing, installation, and configuration of your Tableau Server or integration and configuration of Tableau Cloud. In addition to installing Tableau Server or configuring Tableau Cloud, administrators will also need to plan for the client software installation of Tableau Prep Builder, Tableau Desktop, Tableau Mobile, and Tableau Bridge for Tableau Cloud where applicable.

This document covers system integration and deployment best practices. It will help you plan your deployment strategy. Prior to Tableau Server installation, review Planning ([Windows](https://help.tableau.com/current/server/en-us/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/plan.htm)) and Baseline Configurations ([Windows](https://help.tableau.com/current/server/en-us/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/server_baseline_config.htm)). For full documentation, visit Get Started with Tableau Server ([Windows](https://help.tableau.com/current/server/en-us/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/get_started_server.htm)). Enterprise IT Administrators should also visit the [Tableau Server Enterprise Deployment Guide](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_intro.htm), which provides prescriptive deployment guidance for enterprise scenarios in the context of a reference architecture. The reference architecture reflects industry-standard enterprise deployments. We have tested the reference architecture to verify compliance with security, scale, and performance benchmarks, which confirm to industry-standard best practices.

For Tableau Cloud site configuration and administration, visit [Administer a Site](https://help.tableau.com/current/online/en-us/to_site_startup.htm).

## Other articles in this section