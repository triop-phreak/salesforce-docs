---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6573c74e8e1adfcf1239753aefd11e5b6aea596986f5ff5163ac8c0920f6d4b9
title: Tableau Maintenance
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4405ccab9bde541123065ad36166decd80c97b9a6538996f3e3cae972a8c0120
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Skip to main content](#main-content)

# Tableau Maintenance

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

As the use of analytics grows across your organization, Tableau will become mission-critical for data-driven business decisions. Regular maintenance activities will keep your Tableau deployment running in top condition.Monitoring data will be the driver behind many maintenance decisions.

You will operationalize change management processes to support the increased use of analytics, including performance tuning, load testing, and capacity planning for Tableau Server. For both Tableau Server and Tableau Cloud, upgrades will need to be planned and executed alongside the communications, education, and support plans to move to a new version of Tableau.

## Tableau Server

Tableau Server Administrators will check the status of the server, analyze and monitor server activity, manage scheduled tasks, and perform other maintenance activities. Tableau Server maintenance activities are listed in the table below:

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Task</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                            <th>
                                <p>With</p>
                            </th>
                            <th>
                                <p>Frequency</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Active Directory Synchronization</p>
                            </td>
                            <td>
                                <p>Synchronizes Active Directory groups</p>
                            </td>
                            <td>
                                <p>Tableau Server Settings</p>
                            </td>
                            <td>
                                <p>Daily</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Backup Production Environment</p>
                            </td>
                            <td>
                                <p>Creates a copy of content and settings in location outside of Tableau Server cluster, retained for last seven days</p>
                            </td>
                            <td>
                                <p>TSM CLI</p>
                            </td>
                            <td>
                                <p>Daily</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Restore Production to Test Environment</p>
                            </td>
                            <td>
                                <p>Puts test environment in current state of production environment</p>
                            </td>
                            <td>
                                <p>TSM CLI</p>
                            </td>
                            <td>
                                <p>Prior to load testing, testing an upgrade, or participation in beta program</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Database Maintenance/</p>
                                <p>Log File Cleanup</p>
                            </td>
                            <td>
                                <p>Remove&nbsp;and archive Tableau Server&nbsp;log files, temporary files, and rows from the table http_requests&nbsp;in the Tableau Server PostgreSQL database</p>
                            </td>
                            <td>
                                <p>TSM CLI</p>
                            </td>
                            <td>
                                <p>Monthly</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Load Testing/<br>Capacity Planning</p>
                            </td>
                            <td>
                                <p>Understand your Tableau Server's capacity with respect to your environment, data, workload, and usage profile</p>
                            </td>
                            <td>
                                <p>TabJolt (Windows only)</p>
                            </td>
                            <td>
                                <p>Quarterly</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Resource Management</p>
                            </td>
                            <td>
                                <p>Archive stale content that has not been accessed in 180 days</p>
                            </td>
                            <td>
                                <p>Admin View</p>
                            </td>
                            <td>
                                <p>Two to four times per year prior to upgrade</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Upgrades</p>
                            </td>
                            <td>
                                <p>Process to evaluate new releases and plan/execute the upgrade</p>
                            </td>
                            <td>
                                <p>TSM CLI</p>
                            </td>
                            <td>
                                <p>Agreed-upon cadence among sponsors and project team</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Cloud

One of the benefits of Tableau Cloud is that it is maintained by Tableau because it is a SaaS analytics platform. As a result, minimal maintenance activities are needed:

<table class="table--plain">
                    <colgroup><col style="width: 135px;">
                    <col style="width: 460px;">
                    <col style="width: 83px;">
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>
                                <p>Task</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                            <th>
                                <p>With</p>
                            </th>
                            <th>
                                <p>Frequency</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Stale Content Management</p>
                            </td>
                            <td>
                                <p>Archive stale content that has not been accessed in 180 days</p>
                            </td>
                            <td>
                                <p>Admin View</p>
                            </td>
                            <td>
                                <p>Two to four times per year</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Client Upgrades</p>
                            </td>
                            <td>
                                <p>Process to evaluate new releases and plan/execute the client upgrade</p>
                            </td>
                            <td>
                                <p>Client testing</p>
                            </td>
                            <td>
                                <p>On release schedule</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Other articles in this section