---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f0e3ce0c7c6dde0df2a4ef1a6bff6c7e0faa9f82c2c2dd45b740a935f2a6e65
title: Tableau maintenance
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7107d2437860bb2f722999f9fea25e281c0661f64aeb5e3a75da6f6e9132e919
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Skip to main content](#main-content)

# Tableau maintenance

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

As the use of analytics grows across your organisation, Tableau will become mission-critical for data-driven business decisions. Regular maintenance activities will keep your Tableau deployment running in top condition. Monitoring data will be the driver behind many maintenance decisions.

You will operationalise change management processes to support the increased use of analytics, including performance tuning, load testing and capacity planning for Tableau Server. For both Tableau Server and Tableau Cloud, upgrades will need to be planned and executed alongside the communications, education and support plans to move to a new version of Tableau.

## Tableau Server

Tableau Server administrators will check the status of the server, analyse and monitor server activity, manage scheduled tasks and perform other maintenance activities. Tableau Server maintenance activities are listed in the table below:

<table class="table--plain"><thead><tr><th><p>Task</p></th><th><p>Description</p></th><th><p>With</p></th><th><p>Frequency</p></th></tr></thead><tbody><tr><td><p>Active Directory Synchronisation</p></td><td><p>Synchronises Active Directory groups</p></td><td><p>Tableau Server settings</p></td><td><p>Daily</p></td></tr><tr><td><p>Backup production environment</p></td><td><p>Creates a copy of content and settings in location outside of the Tableau Server cluster, retained for seven days</p></td><td><p>TSM CLI</p></td><td><p>Daily</p></td></tr><tr><td><p>Restore production to test environment</p></td><td><p>Puts test environment in current state of production environment</p></td><td><p>TSM CLI</p></td><td><p>Prior to load testing, testing an upgrade or participation in beta programme</p></td></tr><tr><td><p>Database maintenance /</p><p>log file cleanup</p></td><td><p>Remove&nbsp;and archive Tableau Server&nbsp;log files, temporary files and rows from the table http_requests&nbsp;in the Tableau Server PostgreSQL database</p></td><td><p>TSM CLI</p></td><td><p>Monthly</p><p>&nbsp;</p></td></tr><tr><td><p>Load testing /<br>Capacity Planning</p></td><td><p>Understand your Tableau Server’s capacity with respect to your environment, data, workload and usage profile</p></td><td><p>TabJolt (Windows only)</p></td><td><p>Quarterly</p></td></tr><tr><td><p>Resource management</p></td><td><p>Archive stale content that has not been accessed in 180 days</p></td><td><p>Admin view</p></td><td><p>Two to four times per year prior to upgrade</p></td></tr><tr><td><p>Upgrades</p></td><td><p>Process to evaluate new releases and plan/execute the upgrade</p></td><td><p>TSM CLI</p></td><td><p>Agreed-upon schedule among sponsors and project team</p></td></tr></tbody></table>

## Tableau Cloud

One of the benefits of Tableau Cloud is that it is maintained by Tableau because it is a SaaS analytics platform. As a result, minimal maintenance activities are needed:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Task</p></th><th><p>Description</p></th><th><p>With</p></th><th><p>Frequency</p></th></tr></thead><tbody><tr><td><p>Stale content management</p></td><td><p>Archive stale content that has not been accessed in 180 days</p></td><td><p>Admin view</p></td><td><p>Two to four times per year</p></td></tr><tr><td><p>Client upgrades</p></td><td><p>Process to evaluate new releases and plan/execute the client upgrade</p></td><td><p>Client testing</p></td><td><p>On release schedule</p></td></tr></tbody></table>

## Other articles in this section