---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c227c81188ec9aa89fdf48022027702ef5ab20b47fc79bddd1f1cd7eac6af4f0
title: Server Settings (General and Customization)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/maintenance_set.md
canonical_url: https://help.tableau.com/current/server/en-us/maintenance_set.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8dd6d6dc00895bc362432248200facfeec5d0e5f2a936c5559c5c1db891caf2
description: Reference for general and customization server settings on Tableau Server.
---
[Skip to main content](#main-content)

# Server Settings (General and Customization)

The following settings are available on the General and Customization pages in Server - Settings.

Many of these settings move from the Server Settings page to the Site Settings page when there is more than one site on the server. These are marked with "Moves to Site Settings on multi-site servers."

## General

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 261px;">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 437px;">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;">Setting</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: left;">Description</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Site Name and ID</strong>
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifies the site name seen in the user interface and the ID seen in the site URL. (If you are editing the Default site, you cannot change the ID.)

<p>You can't change the “#/site” portion of the URL (for example, http://localhost/#/site/sales). In multi-site server environments, these segments appear in the URL for sites other than the Default site.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Storage </strong> 
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Select either <span class="uicontrol">Server Limit</span> or <span class="uicontrol">GB</span>, and for the latter enter the number of gigabytes you want as a limit for storage space for published workbooks, extracts, and other data sources.

<p>If you set a server limit and the site exceeds it, publishers will be prevented from uploading new content until the site is under the limit again. Server administrators can track where the site is relative to its limit using the Max Storage and Storage Used columns on the Sites page.
</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Revision History</strong> 
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifies the number of previous versions of workbooks, flows, and data sources that are stored on the server.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Managing Users</strong> 
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Determines whether only server administrators can add and remove users and change their site roles, or whether site administrators can too.<p>If you allow site administrators to manage users, specify how many users they can add to the site by selecting one of the following:</p><ul><li>Server Limit adds the number of available server seat licenses. For a server with core-based licensing, there is no limit. </li><li>Site Limit lets  site administrators add users up to a limit you specify.</li><li>Site Role Limit lets site administrators  add users of each site role up to the license limit you specify for the site.</li></ul><p>For more information, see <a href="https://help.tableau.com/current/server/en-us/view_licenses.htm" target="_blank">View Server Licenses</a>.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Web Authoring</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether browser-based authoring is enabled for the site. When web authoring for workbooks is disabled, users can't create or edit published workbooks from the server web environment but instead must use <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> to republish the workbook. 
When web authoring for flows is disabled, users can't create or edit published flows from the server web environment but instead must use <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> to re-publish the flow.
                        <p>For more information, see <a href="https://help.tableau.com/current/online/en-us/web_author_enable.htm" target="_blank">Set a Site’s Web Authoring Access and Functions</a> in Tableau Cloud Help.
</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Prep Conductor</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether users with appropriate permissions can schedule and monitor flows. Tableau Prep Conductor is part of  Tableau <span class="mc-variable Variables.DM_sku variable">Data Management</span>. For more information, see <a href="https://help.tableau.com/current/prep/en-us/prep_conductor_get_started.htm" target="_blank">About Tableau Prep Conductor</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Catalog</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Turns off Catalog capabilities when Tableau Server or a Tableau Cloud site is licensed with <span class="mc-variable Variables.DM_sku variable">Data Management</span>. For more information, see <a href="https://help.tableau.com/current/server/en-us/dm_catalog_enable.htm#disable-catalog" target="_blank">Disable Catalog</a>.  </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Email Settings</strong> 
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifies the From address and message footer seen in automatic emails for alerts and subscriptions.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Workbook Performance after a Scheduled Refresh</strong>  
                        <p>Moves to Site Settings on multi-site servers.</p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pre-computes recently viewed workbooks with scheduled refreshes to open them faster. For more information, see <a href="https://help.tableau.com/current/server/en-us/perf_workbook_scheduled_refresh.htm" target="_blank">Configure Workbook Performance after a Scheduled Refresh</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Workbook Performance Metrics</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lets site users collect metrics on how workbooks perform, such as how quickly they load
To initiate recording, users must add a parameter to the workbook's URL. For more information, see <a href="https://help.tableau.com/current/server/en-us/perf_record_create_server.htm" target="_blank">Create a Performance Recording</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Managed Keychain Clean Up</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lets site administrators manage saved credential keychains for OAuth connections on the site. For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm#removing-unused-keychain-records" target="_blank">OAuth Connections</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Automatically Suspend Extract Refresh Tasks</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">To save resources, Tableau can automatically suspend extract refresh tasks for inactive workbooks. This feature applies only to refresh schedules that run weekly or more often. For more information, see <a href="https://help.tableau.com/current/online/en-us/extract_auto_suspend.htm" target="_blank">Automatically Suspend Extract Refreshes for Inactive Workbooks</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>User Visibility</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls what user and group names are visible to other users. For more information, see <a href="https://help.tableau.com/current/online/en-us/user_visibility.htm" target="_blank">Manage User Visibility</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Availability of Ask Data</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether Ask Data is enabled or disabled by default for data sources. Ask Data lets users query data using conversational language and automatically see visualizations. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm" target="_blank">Automatically Build Views with Ask Data</a> in Tableau user Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Availability of Explain Data</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether site users with the appropriate permissions can run Explain Data and authors can access Explain Data Settings. For more information, see <a href="https://help.tableau.com/current/server/en-us/explain_data_control_access.htm" class="xref">Control Access to Explain Data</a>. To learn more about Explain Data, see <a href="https://help.tableau.com/current/server/en-us/explain_data.htm" class="xref">Discover Insights Faster with Explain Data</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Automatic Access to Metadata about Databases and Tables</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Automatically grants users certain capabilities to external assets using derived permissions. For more information, see <a href="https://help.tableau.com/current/online/en-us/dm_perms_assets.htm#derived_checkbox" target="_blank">Turn off derived permissions</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Sensitive Lineage Data</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
Specifies whether sensitive lineage data should be obfuscated or filtered when users don’t have the appropriate permissions to related metadata. For more information, see <a href="https://help.tableau.com/current/online/en-us/dm_perms_assets.htm#lineage_checkbox" target="_blank">Sensitive lineage data</a>.
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><strong>Extract Encryption at Rest</strong>
                                </p>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lets you encrypt .hyper extracts while they are stored on Tableau Server. Server administrators can enforce encryption of all extracts on their site or allow users to encrypt all extracts associated with particular published workbooks or data sources. For more information, see <a href="https://help.tableau.com/current/server/en-us/security_ear.htm" target="_blank">Extract Encryption at Rest</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Mobile</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p> Enable offline previews</p>
                                        <p>Controls whether offline previews are generated for display when users access the site on Tableau Mobile. For more information, see <a href="https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_snapshots.htm" target="_blank">Manage Tableau Mobile Data on Devices</a> in the Tableau Mobile Deployment Guide.</p>
                                    </li>
                                    <li>
                                        <p>Enable app lock</p>
                                        <p>Requires a biometric method or device passcode for users to open the site on Tableau Mobile. For more information, see <a href="https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_sso.htm#enable-app-lock-for-added-security" target="_blank">Enable App Lock for Added Security</a> in the Tableau Mobile Deployment Guide.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Sharing </strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
Allows users to share items directly with other users. When an item is shared, the recipients get a notification and the item is added to their Shared with Me page. If this is not enabled, users can only copy a link to share. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/shareworkbooks.htm" target="_blank">Share Web Content</a> in Tableau user Help.
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Comments</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether users can add remarks in a Comments side pane for each view and @mention other Tableau users to notify them via email.

For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/comment.htm" target="_blank">Comment on Views</a> in Tableau user Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Data-Driven Alerts</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lets users automatically receive emails when data reaches key thresholds. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm" target="_blank">Send Data-Driven Alerts</a> in Tableau user Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tagging</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
						Specifies the number of tags that users can add to items. The default limit is 50 tags, and the maximum is 200. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/tags.htm" target="_blank">Use Tags</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Recommendations for Views</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
Controls whether recommendations show on the site and whether the names of users who have looked at recommended items show on recommendation tooltips.
<p class="note"><b>Note:</b> If you use Tableau Server, your administrator can disable Recommendations.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Request Access</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
Lets users send access requests to content or project owners. For more information, see <a href="https://help.tableau.com/current/online/en-us/Request_access.htm" target="_blank">Let Site Users Request Access to Content</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Cross-Database Joins</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Determines where the join process happens when joining data from multiple sources. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm#integration" target="_blank">Combine Tables from Different Databases</a> in Tableau user Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Metrics Content Type</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
							Controls whether metrics are available on the site. When enabled, users can create metrics from views and metrics appear as a content type. When disabled, metrics won't appear on the site or continue to sync; however, you can re-enable the feature to bring back previously created metrics. For more information, see "Set Up for Metrics" in <a href="https://help.tableau.com/current/online/en-us/metrics_admin.htm" target="_blank">Tableau Cloud Help</a> or <a href="https://help.tableau.com/current/server/en-us/metrics_admin.htm" target="_blank">Tableau Server Help</a>.
</p>
                                <div class="note--warning">
                                    <p><strong>Retirement of the legacy metrics feature</strong>
                                    </p>
                                    <p>Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and  in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience  to track metrics and ask questions of your data. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm">Create Metrics with Tableau Pulse</a> to learn about the new experience and <a href="https://help.tableau.com/current/online/en-us/metrics_create.htm">Create and Troubleshoot Metrics (Retired)</a> for  the retired feature.</p>
                                </div>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Site Time Zone for Extracts</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The default time zone for extract-based data sources in a site is Coordinated Universal Time (UTC). Site administrators can set a different time zone. For more information, see <a href="https://help.tableau.com/current/server/en-us/tz_for_extracts.htm" target="_blank">Set the Site Time Zone for Extracts</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Run Now </b>
                                <p> On multi-site servers this appears on both Server Settings (at bottom of page)&nbsp;and Site Settings.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Server administrators can use this setting to allow or block users from manually running extract refreshes, flow runs, and subscriptions. This setting can be applied at the server level to include all the sites on Tableau Server or applied at the site level to include only specific sites. </p>
                                <ul>
                                    <li>By default, this option is set to allow users to run jobs manually. Clear the check box to prevent users from running jobs manually. </li>
                                    <li>This applies only to jobs that are manually initiated by a user from the web interface, REST API calls, or tabcmd commands. Jobs initiated from scheduled tasks will continue to run at the schedule time and will not be affected. </li>
                                    <li>Select  <span class="uicontrol">Run Now</span> to allow users to change the connection type (Live/Extract) of data sources on the web.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Manage Notifications</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        Controls how site users can receive notifications for events such as extract jobs, flow runs, or when another user shares content with them or mentions them in a comment. Notifications can be seen in their Tableau site via the notification center or sent by email. 
When a notification is enabled, users can configure their notification preferences on their Account Settings page. 

                    </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Flow Subscriptions</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
						Controls  whether flow owners can schedule and send emails with flow output data to themselves and others. When you allow flow subscriptions, you can control whether flow output data is included in the subscription email and whether flow output files are attached to the email. For more information, see <a href="https://help.tableau.com/current/server/en-us/prep_conductor_subscribe_to_flow.htm" class="xref">Notify Users of Successful Flow Runs</a>.


					</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Web Page Objects</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether these dashboard objects can display target URLs. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboards_create.htm#Be_security-savvy" target="_blank">Security for Web Page objects</a> in Tableau user Help.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Personal Space</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Allows Creator and Explorer site users to  create and save content to a private Personal Space. When Personal Space is turned on, you can set user storage limits. For more information, see  <a href="https://help.tableau.com/current/server/en-us/personal_space.htm" class="xref">Create and Edit Private Content in Personal Space</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Collections</strong>
                                <p>Moves to Site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether collections are available. When you turn on collections, users can create collections to organize content and browse collections made available by other users. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/collections.htm">Organize Items in a Collection</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>OAuth Clients Registry</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For a subset of connectors, you can register  a custom OAuth client for the site to override an OAuth client that has been configured for the server. By registering a custom OAuth client, you enable new and existing connections to use the site-level OAuth client instead of the server-wide OAuth client.  For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm#custom_oauth_server" class="xref">Configure a custom OAuth for a site</a>.
                    </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>View Acceleration</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether Creator and Explorer site users can accelerate the views in their <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> workbooks for faster loading times. When you allow view acceleration, you can set a maximum number of views to be accelerated, and you can choose to automatically suspend acceleration for views that repeatedly fail the acceleration task. For more information, see <a href="https://help.tableau.com/current/server/en-us/data_acceleration.htm">View Acceleration</a>.
                    </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Start Page</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Links to the server's current default start page for all users. For more information on how to change the default start page, see <a href="https://help.tableau.com/current/server/en-us/maintenance_startpg.htm" class="xref">Set the Default Start Page for All Users</a>. Individual users will be able to override this setting (see <a href="https://help.tableau.com/current/pro/desktop/en-us/useracct.htm" target="_blank">Access Your Profile and Account Settings</a> for details). </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Guest Access </b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
						Allows users to view and
						interact with embedded views without having to sign in to a Tableau
						Server account. Permission can be assigned to the Guest User account
						to control the interactivity allowed for each view. This option
						is only available if you have a core-based server license. 
						<p>This option can be used with <span class="uicontrol">Enable automatic logon</span>,
					an option you can select during <a href="https://help.tableau.com/current/server/en-us/config_general.htm">Setup</a>.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Embedded Credentials in Content </strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>
								Let publishers embed  credentials in a data source, flow, or workbook</p>
                                        <p>Allows publishers
									to attach passwords to published workbooks or flows that will automatically
									authenticate web users to connect to data sources. The passwords
									are attached to workbooks or flow inputs and are only accessible on the server. For example, when a workbook is opened in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, users still
									need to enter a user name and password to connect to the data source.
									When this setting is turned off, all existing embedded passwords
									are saved but are not used for authentication. If you turn
									the setting back on, users don't have to re-embed the passwords.
								</p>
                                    </li>
                                    <li>
                                        <p>Let publishers schedule flow runs and extract refreshes</p>
                                        <p>Allows publishers to assign
									workbooks or flows to schedules. This option is only available if <span class="uicontrol">Let publishers embed credentials in a data source, flow, or workbook</span> is enabled. When this setting is enabled,
								<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> users will see scheduling options in the Publish dialog box.                    </p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="sign_in_custom"></a><b>Sign In Customization</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Add a custom note to the server sign in page. The Sign In setting lets you add text. You can optionally add a URL to make the text a link. This note will also appear if a user receives a sign in error. </p>
                                <p>Custom notes do not display on Tableau Mobile. If Tableau Server is configured with <a href="https://help.tableau.com/current/server-linux/en-us/identity_pools.htm" target="_blank">identity pools</a>, the Sign In Customization note appears on both the Tableau Server landing page below all sign-in options and on the page where your initial pool (TSM configured) users enter their username and password.</p>
                                <p>To set a custom note, sign in to a site on <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>. On the left-side navigation pane, select <span class="uicontrol">Manage all sites</span> from the drop-down site list. Select <span class="uicontrol">Settings</span> and add a message to <span class="uicontrol">Sign In Customization</span>.  </p>
                                <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/customize.htm" class="xref">Customize Your Server</a>.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="Recommendations_admin"></a><strong>Recommendations Training Schedule</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
						Recommendations take two forms: recommendations for data sources and tables (for <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>) and recommendations for views (for Tableau Server). Recommendations are based on the popularity of content and on content used by other users determined to be similar to the current user.
						<p>The training schedule controls how often the server checks for new content and new usage information to keep the recommendations up to date. New content includes new and updated data sources and workbooks. New usage information includes information such as "Laura Rodriquez used the Food Catering data source" and "Henry Wilson accessed the Monthly Sales view."</p><p>If you notice an impact on server performance, schedule this process to occur at a time when the server load is low. To track performance impact, look for the "Recommendations Trainer" or "View Recommendations Trainer" tasks in the <a href="https://help.tableau.com/current/server/en-us/adminview_backgrnd_nonextract.htm" class="xref">Background Tasks for Non Extracts</a> view. </p><p>
							If you want to disable Recommendations, change the <a href="https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#recommendations">tsm configuration set</a> option "recommendations.enabled" to false. If you want to disable only recommendations for views, change the option “recommendations.vizrecs.enabled” to false.
					</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Connected Clients </span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls whether mobile users must sign in and provide their credentials every time they connect to Tableau Server, or if users can connect with their devices to Tableau Server without providing credentials after they authenticate their device successfully the first time. For more information, see <a href="https://help.tableau.com/current/server/en-us/devices_connected_credentials.htm" class="xref">Disable Automatic Client Authentication</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Language and Locale</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls the language used for the server user interface and the
						locale used for views. Individual users can override this setting
						on
						their Account Settings page. Also, web browser settings are evaluated first to determine which language and locale should be used.
					For more information, see <a href="https://help.tableau.com/current/server/en-us/lang_intro.htm" class="xref">Language and Locale for Tableau Server</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Saved Credentials for Data Sources </b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>Let users save passwords for data sources
								</p>
                                        <p>Allows users to choose "Remember my password" and save
									data source passwords across multiple visits, browsers, and devices. (By default,
									users can choose to "Remember my password until I sign out," which
								lets them save their password only for a single browser session.) </p>
                                        <p>As an administrator, you can <a href="https://help.tableau.com/current/server/en-us/maintenance_clearpw.htm">clear all saved passwords</a> at any time. In addition, users can clear their own saved passwords.</p>
                                    </li>
                                    <li>
                                        <p>Let users save OAuth access tokens for data sources </p>
                                        <p>Allows users to store access tokens with their user preferences. Access tokens are provided by cloud data sources that support OAuth connections, and they are used instead of user names and passwords to grant access to the data. 
								</p>
                                        <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm" class="xref">OAuth Connections</a></p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Linked Tasks</span>
                                <p> On multi-site servers this appears on both Server Settings and Site Settings.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Server administrators can use this setting to enable users to schedule flow tasks to run one after the other. They can also enable users to trigger the scheduled flow tasks to run  using <span class="uicontrol">Run Now</span>.</p>
                                <p>This setting can be applied at the server level to include all the sites on Tableau Server. The setting can be disabled  at the site level to include only specific sites.</p>
                                <p>If the setting is turned off after linked tasks are scheduled, any tasks that are running will complete and the scheduled linked tasks are hidden and no longer show on the <span class="uicontrol">Scheduled Tasks </span>tab.</p>
                                <p>For more information, see <a href="https://help.tableau.com/current/prep/en-us/prep_conductor_schedule_flow_task.htm#linked_tasks" target="_blank">Schedule linked tasks</a>.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><span class="uicontrol">Flow Parameters</span>
                                </p>
                                <p>On multi-site servers this appears on both Server Settings and Site Settings.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Enables users to schedule and run flows that include parameters.<br></p>
                                <p>Administrators can also enable flow parameters to accept any value. If this option is enabled, any flow user can enter any value in a parameter, potentially exposing data that the user should not have access to.</p>
                                <p>Parameters can be entered in an input step for file name and path, table name, or when using custom SQL queries, in an output step for file name and path and table name, and in any step type for filters or calculated values.</p>
                                <p>Flow parameter settings can be applied at the server level to include all sites on Tableau Server. The settings can be disabled  at the site level to include only specific sites.</p>
                                <p>For more information about using parameters, see <a href="https://help.tableau.com/current/prep/en-us/prep_parameters.htm" target="_blank">Create and Use Parameters in Flows</a> in the Tableau Prep help.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Active Directory Synchronization</strong>
                                <p>Only appears when server is configurefd for AD identity store.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controls the synchronization of all Active Directory groups in <span class="mc-variable Variables.ProductName variable">Tableau Server</span> based on a schedule that you specify after you select the option <span class="uicontrol">Synchronize Active Directory groups on a regular schedule</span>. For more information, see <a href="https://help.tableau.com/current/server/en-us/groups_globalsync.htm#assertions" class="xref">Synchronize External Directory Groups on the Server</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Reset to  Default Settings</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Returns any server settings described here that have been changed since setup back to their original state.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="assertions"></a><b>Assertions for Group Membership</b>
                                <p>On multi-site servers this appears on both Server Settings and Site Settings pages.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Enables local group membership to be controlled and managed by the IdP or through the connected app by dynamically asserting group membership when a user authenticates to Tableau Server. Requires additional configuration in the SAML assertion or JSON web token (JWT). For more information, see <a href="https://help.tableau.com/current/server/en-us/groups_create_local.htm#assertions" class="xref">Dynamic group membership using assertions</a>. </p>
                                <p>
<b>Note:</b> This server-wide setting must be enabled to allow the site-level setting to be enabled.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="group_sets"></a><b>Group Sets</b>
                                <p>Moves to site Settings on multi-site servers.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Enables the <span class="uicontrol">Group Sets</span> page and the ability to create group sets. Group sets can be used by certain users (server admins, site admins, project owners, and content owners) to apply permission rules that require users to be members of all groups in the group set to access content whose permissions are dependent on the group set. For more information, see <a href="https://help.tableau.com/current/server/en-us/group_sets.htm" class="xref">Work with Group Sets</a></td>
                        </tr>
                    </tbody>
                </table>

## Customization

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 261px;">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <th class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;">Setting</th>
                                <th class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: left;">Description</th>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Welcome Banner</strong>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                    <p>Add a custom message to the welcome banner on the home page for all server users to see. The custom message can contain up to 240 characters of text and hyperlinks as well as one paragraph break. Administrators can also disable the default Tableau welcome banner for the server.</p>
                                    <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/customize.htm" class="xref">Customize Your Server</a>.</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## Mobile

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                        <colgroup><col style="width: 196px;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td><b>Setting</b>
                                </td>
                                <td><b>Description</b>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Tableau Mobile</strong>
                                </td>
                                <td>
                                    <p>&nbsp;</p>
                                </td>
                            </tr>
                            <tr>
                                <td>App Lock</td>
                                <td>
Requires a biometric method or device passcode for users to open this site on Tableau Mobile. For more information, see <a href="https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_sso.htm#enable-app-lock-for-added-security" target="_blank">Enable App Lock for Added Security</a> in the Tableau Mobile Deployment Guide.
</td>
                            </tr>
                            <tr>
                                <td>Offline Previews</td>
                                <td>Controls whether offline previews are generated for display when users access the site on Tableau Mobile. For more information, see <a href="https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_snapshots.htm" target="_blank">Manage Tableau Mobile Data on Devices</a> in the Tableau Mobile Deployment Guide.</td>
                            </tr>
                            <tr>
                                <td><strong>Mobile Security Policies</strong>
                                    <p>Added in version 2023.1.0</p>
                                </td>
                                <td>
                            Some security policies are enabled automatically and cannot be disabled. Mobile security policies are not available for MAM versions of Tableau Mobile.
                            <p><strong>Note:</strong> Mobile Security policies configured at the site level override Server-level Mobile Security policies.</p></td>
                            </tr>
                            <tr>
                                <td>
                                    <p>Jailbreak Detection</p>
                                </td>
                                <td>Controls whether a Tableau Mobile app user with a device that has been "jailbroken"&nbsp;or "rooted" is allowed to access content on Tableau, and what level of response occurs when a jailbroken or rooted device is detected.  For more information, see <a href="https://help.tableau.com/current/server/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.</td>
                            </tr>
                            <tr>
                                <td>
                            Malware Detection (Android only)
                            </td>
                                <td>Controls whether malware detection is enabled for mobile devices, and what level of response occurs when malware is detected.  For more information, see <a href="https://help.tableau.com/current/server/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                            </tr>
                            <tr>
                                <td>
                            Maximum Days Offline Without Policy Refresh 
                            </td>
                                <td>Controls whether there is a maximum number of days a mobile device can be offline and still use the app.  For more information, see <a href="https://help.tableau.com/current/server/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                            </tr>
                            <tr>
                                <td>Prevent Debugging </td>
                                <td>Controls whether debuggers are prevented on mobile devices.  For more information, see <a href="https://help.tableau.com/current/server/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                            </tr>
                            <tr>
                                <td>Screen Sharing and Screenshots (Android only)</td>
                                <td>Controls whether a Tableau Mobile user is able to take screenshots or use screen sharing while in the app.  For more information, see <a href="https://help.tableau.com/current/server/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                            </tr>
                        </tbody>
                    </table>