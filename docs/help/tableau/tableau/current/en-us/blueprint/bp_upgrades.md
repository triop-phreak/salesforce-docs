---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7e621271aaab30d9067e19c0a67d0c2ff9742a9e3e6f71bf045cda8b5e0b2ab
title: Upgrades
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_upgrades.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_upgrades.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0be646c11a51be061ad5e1f8f12b05a359bcce681eab85becd7dd351540acf90
description: Blueprint guidance on planning and communicating Tableau upgrades and version compatibility.
---
[Skip to main content](#main-content)

# Upgrades

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

As part of defining your organization's [Analytics Strategy](https://help.tableau.com/current/blueprint/en-us/bp_discovery_process.htm), the cross-functional project team established the guiding principles for upgrades with the [Tableau Upgrade Planning and Process Checklist](https://help.tableau.com/current/blueprint/en-us/bp_upgrade_planning_checklist.htm) The initial decisions about upgrade frequency, version selection, and version compatibility define when and how upgrades are performed. When these areas are addressed early, administrators can better manage users' expectations, rather than having to react to business demands for new features and functionality. In addition, the communications, education, and support plans should be created by the project team in preparation of the software upgrade process outlined in this topic.

## Version Compatibility

Tableau Server, Tableau Cloud, Tableau Desktop, and Tableau Prep Builder are updated regularly. Releases may introduce new features that can have architectural changes to the platform. Due to these changes, upgrades require comprehensive testing in your test environment to mitigate post-upgrade issues. For each upgrade, you should evaluate version compatibility by reviewing the links below:

- [Version Compatibility Between Tableau Desktop and Tableau Server](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_compatibility.htm)
- [Workbook Version Compatibility](https://help.tableau.com/current/pro/desktop/en-us/publish_version_compatibility.htm)
- [Version Compatibility with Tableau Prep](https://help.tableau.com/current/prep/en-us/prep_conductor_compatibility.htm)
- [Version Compatibility with Tableau Cloud](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_compatibility.htm#tableau-online-compatibility)

## Communicating the Upgrade

To notify users of the pending upgrade, Tableau Server administrators should use Tableau Server a [sign in message](https://help.tableau.com/current/server/en-us/maintenance_set.htm#SignInCustom) and/or a [welcome banner message](https://help.tableau.com/current/server/en-us/maintenance_set.htm#customization) to help communicate the downtime window. The sign in message is found in Server Settings > General as shown below:

![A form for customizing the sign-in page for a Tableau Server.](/tableau/current/en-us/blueprint/en-us/Img/bp_sign_in_message.png)

The welcome banner is found in Server Settings > Customization as shown below:

![A gray banner with a line chart and the text "Your Tableau site—where analytics and your organization meet."](/tableau/current/en-us/blueprint/en-us/Img/bp_welcome_banner.png)

Because Tableau Cloud is a fully-hosted solution, Tableau maintains it. The maintenance window for Tableau Cloud is communicated in advance through a pop-up message after sign in, as shown below:

![A dialog indicating a scheduled maintenance period.](/tableau/current/en-us/blueprint/en-us/Img/bp_tol_maintenance.png)

## Software Upgrade Process

For Tableau Server, the software upgrade process will be performed by the Systems Administrator and Tableau Server Administrator roles, who will upgrade the server environments beginning with the test environment. Once validated in the test environment, they will schedule the production environment upgrade and, if applicable, the disaster recovery environment upgrade. The Resource Monitoring Tool master server and agents should also be upgraded too, if deployed.

Beginning with version 2018.2, Tableau Server on Windows is available with [Tableau Services Manager (TSM)](https://help.tableau.com/current/server/en-us/tsm_overview.htm), beginning with version 2018.2 for Tableau Server on Windows and version 2018.1 for Tableau Server on Linux. The Tableau Server upgrade process has changed with the introduction of TSM. TSM is the web-based server configuration and management utility that replaces the Server Configuration utility and the tabadmin command line utility. TSM is used to manage installation and configuration of Tableau Server.

When you upgrade from a pre-TSM version of Tableau Server (2018.1 or earlier) to a version running with TSM, you need to go through some special upgrade steps. These are required only for the pre-TSM to TSM upgrade. Pre-TSM versions of Tableau Server on Windows are versions older than 2018.2. Examples of pre-TSM versions are 9.3, 10.5, and 2018.1. For instructions on how to determine your version of Tableau Server, see [View Server Version](https://help.tableau.com/current/server/en-us/version_server_view.htm).

The Desktop Administrator and Mobile Administrator roles will be responsible for packaging and updating Tableau Desktop, Tableau Prep Builder, and Tableau Mobile, which apply to both Tableau Server and Tableau Cloud deployments. Review and upgrade other applications based on your installations, such as tabcmd, Tableau Bridge for Tableau Cloud, and the Content Migration Tool.

For every upgrade, you should evaluate the following areas:

- Understand how Tableau is used: how an upgrade may affect existing use cases and enable new use cases.
- Assess the current deployment using monitoring and measurement data: topology, content, users.
- Compare with future state: sources of data, configuration changes, capacity vs. planned user onboarding schedule.
- Inventory existing software versions: client machines, drivers, mobile devices.
- Identify programmatic dependencies:  embedded analytics, API-related, multi-instance deployments, client software versions and compatibility.
- Schedule a retrospective to understand what worked and what didn't, including identifying opportunities for improvement.

Before you upgrade Tableau Server ([Windows](https://help.tableau.com/current/server/en-us/sug_plan.htm)| [Linux](https://help.tableau.com/current/server-linux/en-us/sug_plan.htm)), you should review and complete the Upgrade Process Checklist below. It is included in the [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx), so that it can be customized for your requirements. Tableau Cloud customers should complete the first two tasks in Research the Upgrade, then skip to the tasks labeled [Perform the Client Upgrades](#client_upgrade). Additional input from the Enterprise Architect, Database Administrator, Security Administrator, and Network Administrator roles may be needed if changes are required in their corresponding area of expertise.

Note: Specific tasks related to pre-TSM to TSM version upgrades are designated with an asterisk in the tables below.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Research the Upgrade</p>
                            </th>
                            <th>
                                <p class="Hyperlink">Yes</p>
                            </th>
                            <th>
                                <p class="Hyperlink">No</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Review Release Notes: <a href="https://www.tableau.com/support/releases/server" class="Hyperlink">Tableau Server</a> |  <a href="https://www.tableau.com/support/releases/online" class="Hyperlink">Tableau Cloud</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/whatsnew_server.htm" class="Hyperlink">What's New and Changed in Tableau Server</a> | <a href="https://help.tableau.com/current/online/en-us/whatsnew_online.htm">What's New in Tableau Cloud</a>
                        </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; <span class="Hyperlink">Upgrade from Tableau Server 2018.1 or earlier to TSM</span><a href="https://help.tableau.com/current/server-linux/en-us/sug_upgrade_10_5.htm">Linux</a> | <a href="https://help.tableau.com/current/server/en-gb/sug_pretsm_to_tsm.htm">Windows</a> | <a href="https://community.tableau.com/s/question/0D54T00000C5RkrSAF/tableau-server-upgrade-steps-from-pretsm-20181-or-older-to-tsm-20182-or-newer">Tableau Community Forum Post</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; <a href="https://help.tableau.com/current/server/en-gb/tabadmin-to-tsm.htm"><span class="Hyperlink">Comparing Functionality of tabadmin to TSM</span></a>*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Validate sufficient capacity to support workload</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Install on existing hardware</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; <a href="https://help.tableau.com/current/server/en-us/upgrade_migrate.htm" class="Hyperlink">Migrate to New Hardware</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_compatibility.htm" class="Hyperlink">Finding and Resolving Compatibility Issues</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Prepare for the Server Upgrade</p>
                            </th>
                            <th>
                                <p class="Hyperlink">Yes</p>
                            </th>
                            <th>
                                <p class="Hyperlink">No</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Review and validate documented settings in Tableau Server Architecture &amp; Configuration Design Document</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Customizations</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; SMTP configuration</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; SSL configuration and certificates</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; SAML configuration, certificates, and IdP metadata files</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Kerberos configuration</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; OpenID configuration</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Addition node(s) configuration</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Quantify projects, workbooks, views, data sources</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Quantify users and groups</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://www.tableau.com/support/releases/server" class="Hyperlink">Download setup files</a> for the new Tableau Server version</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/db_backup.htm" class="Hyperlink">Back up Tableau Server data</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Check your product maintenance status</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Test the Server Upgrade</p>
                            </th>
                            <th>
                                <p class="Hyperlink">Yes</p>
                            </th>
                            <th>
                                <p class="Hyperlink">No</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#create-test-environment" class="Hyperlink">Prepare a test environment</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#upgrade-test-environment" class="Hyperlink">Upgrade the test environment</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#confirm-existing-functionality" class="Hyperlink">Confirm Tableau Server functionality</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Server processes</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; User access</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Publishing workbooks and data sources</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; View published workbooks</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Subscriptions and extract refreshes</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Permissions</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Command-line utilities and APIs</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#Performance-and-user-acceptance-testing" class="Hyperlink">Performance and user acceptance testing</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; <a href="https://help.tableau.com/current/server/en-us/perf_resources.htm" class="Hyperlink">Performance Resources</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; <a href="https://help.tableau.com/current/server/en-us/sug_test.htm#performance-and-user-acceptance-testing" class="Hyperlink">Test Workbook Performance</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#test-new-features" class="Hyperlink">Test new features</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_test.htm#communicate" class="Hyperlink">Communicate the planned upgrade window</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Note: Specific tasks related to pre-TSM to TSM version upgrades are designated with an asterisk in the tables below.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Perform the Server Upgrade</p>
                            </th>
                            <th>
                                <p class="Hyperlink">Yes</p>
                            </th>
                            <th>
                                <p class="Hyperlink">No</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Communicate the pending upgrade</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Disable subscriptions and scheduling</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Create a pre-upgrade backup of Tableau Server data. Reference <a href="https://help.tableau.com/current/server/en-us/db_backup.htm"><span class="Hyperlink">Back up Tableau Server data</span></a> for assistance.</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Uninstall existing pre-TSM version of Tableau Server and save tsbak file to another location*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/sug_plan.htm"><span class="Hyperlink">Upgrade Tableau Server</span></a> </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Install initial node</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Install other nodes in cluster</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Run the upgrade script to complete the installation</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Login to TSM and start Tableau Server</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Restore gathered files*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Validate the upgrade</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify status of Tableau Server processes</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify Tableau Server settings</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Enable subscriptions and scheduling</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Modify Tableau Server processes (if needed)</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Review User access</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify publishing workbooks and data sources</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; View published workbooks</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Review Permissions</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify Command-line utilities and APIs</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Login to Tableau Server</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify count of projects, workbooks, views, data sources</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify count of users and groups</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>&nbsp;&nbsp;&nbsp;&nbsp; Verify database connectivity</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Execute backup script</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/rmt-admin-upgrade.htm">Upgrade Resource Monitoring Tool master server and agents</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Communicate the successful upgrade</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink"><a name="client_upgrade">Perform the Client Upgrades</a>
                                </p>
                            </th>
                            <th>
                                <p class="Hyperlink">Yes</p>
                            </th>
                            <th>
                                <p class="Hyperlink">No</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Communicate the client software to be upgraded (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, tabcmd, Content Migration Tool, Tableau Mobile, Tableau Bridge) </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_upgrade.htm">Upgrade <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> and Tableau Prep Builder</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/tabcmd.htm#tabcmd-install">Upgrade tabcmd</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/cmt-upgrade.htm">Upgrade Content Migration Tool</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_intro.htm">Upgrade Tableau Mobile (auto update, publish to MDM)</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://kb.tableau.com/articles/howto/how-to-upgrade-tableau-bridge">Upgrade Tableau Bridge (for Tableau Cloud)</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>