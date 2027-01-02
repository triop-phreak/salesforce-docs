---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55f98f08ab48f15fe0af133778b98fd8616f54fb7e4c1ea4dd41d6eebc3f72a5
title: Site Settings Reference
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/sites_add.md
canonical_url: https://help.tableau.com/current/online/en-us/sites_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b188ad85b6a9cbf02706e41928a92984a630f7f75a4cecb77de6a9748a3b7b4
description: Reference for site settings available in Tableau Cloud and Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Site Settings Reference

Customize a site for your organization using the settings below. To view and edit site settings, you must be a Site Administrator on Tableau Cloud or Server Administrator on Tableau Server.

Site settings are displayed differently in Tableau Cloud and Tableau Server. The settings available to you depend on your site configuration and whether you use Tableau Cloud or Tableau Server. To easily find a specific setting below, press Ctrl+F (Windows) or Command+F (macOS) and search for the setting.

## Accessing site settings

- (Tableau Cloud) From the Home page, expand the side pane, and click Settings at bottom.
    
    ![Tableau Cloud navigation menu with settings option.](/tableau/current/en-us/online/en-us/Img/site_settings_sidebar.png)
- (Tableau Server) If you're editing an existing site, select it on the Sites page, and then select **Edit Settings**. Or, in a single-site deployment, click Settings at the bottom of the side pane.
    
    ![Edit Settings on a Tableau Site.](/tableau/current/en-us/online/en-us/Img/sites_ms_edit.png)

## General tab

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Setting</b>
                            </td>
                            <td><b>Description</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Site Name and ID (Tableau Server Administrators only)</td>
                            <td>Specifies the site name seen in the user interface and the ID seen in the site URL. (If you’re editing the Default site, you can’t change the ID.)

					<p>You can't change the “#/site” portion of the URL (for example, http://localhost/#/site/sales). In multi-site server environments, these segments appear in the URL for sites other than the Default site.</p></td>
                        </tr>
                        <tr>
                            <td>Storage (Tableau Server Administrators only)</td>
                            <td>Select either <span class="uicontrol">Server Limit</span> or <span class="uicontrol">GB</span>, and for the latter enter the number of gigabytes you want as a limit for storage space for published workbooks, extracts, and other data sources.

						<p>If you set a server limit and the site exceeds it, publishers will be prevented from uploading new content until the site is under the limit again. Server administrators can track where the site is relative to its limit using the Max Storage and Storage Used columns on the Sites page.
					</p></td>
                        </tr>
                        <tr>
                            <td>Revision History (Tableau Server Administrators only)</td>
                            <td>Specifies the number of previous versions of workbooks, flows, and data sources that are stored on the server.</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep Conductor</td>
                            <td>Controls whether users with appropriate permissions can schedule and monitor flows. Tableau Prep Conductor is part of <span class="mc-variable Variables.DM_sku variable">Data Management</span>. For more information, see <a href="https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm" target="_blank">Tableau Prep Conductor</a>.</td>
                        </tr>
                        <tr>
                            <td>Web Authoring</td>
                            <td>Controls whether browser-based authoring is enabled for the site. When web authoring for workbooks is disabled, users can't create or edit published workbooks from the server web environment but instead must use <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> to republish the workbook. 
When web authoring for flows is disabled, users can't create or edit published flows from the server web environment but instead must use <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> to re-publish the flow.
                        <p>For more information, see <a href="https://help.tableau.com/current/online/en-us/web_author_enable.htm" target="_blank">Set a Site’s Web Authoring Access and Functions</a> in Tableau Cloud Help.
</p></td>
                        </tr>
                        <tr>
                            <td><a name="ManageUsers"></a>Managing Users (Tableau Server Administrators only)</td>
                            <td>Determines whether only server administrators can add and remove users and change their site roles, or whether site administrators can too.<p>If you allow site administrators to manage users, specify how many users they can add to the site by selecting one of the following:</p><ul><li>Server Limit adds the number of available server seat licenses. For a server with core-based licensing, there’s no limit. </li><li>Site Limit lets  site administrators add users up to a limit you specify.</li><li>Site Role Limit lets site administrators  add users of each site role up to the license limit you specify for the site.</li></ul><p>For more information, see <a href="https://help.tableau.com/current/server/en-us/view_licenses.htm" target="_blank">View Server Licenses</a>.</p></td>
                        </tr>
                        <tr>
                            <td>Guest Access (Tableau Server Administrators only)</td>
                            <td>Lets people who lack a Tableau Server account see views that have guest access permissions.<p class="note"><b>Note:</b> If you use Tableau Server, your administrator can disable Guest Access.</p></td>
                        </tr>
                        <tr>
                            <td>Tableau Catalog</td>
                            <td>Turns off Catalog capabilities when Tableau Server or a Tableau Cloud site is licensed with <span class="mc-variable Variables.DM_sku variable">Data Management</span>. For more information, see <a href="https://help.tableau.com/current/server/en-us/dm_catalog_enable.htm#disable-catalog" target="_blank">Disable Catalog</a>.  </td>
                        </tr>
                        <tr>
                            <td>Workbook Performance after a Scheduled Refresh (Tableau Server Administrators only)</td>
                            <td>Pre-computes recently viewed workbooks with scheduled refreshes to open them faster. For more information, see <a href="https://help.tableau.com/current/server/en-us/perf_workbook_scheduled_refresh.htm" target="_blank">Configure Workbook Performance after a Scheduled Refresh</a>.</td>
                        </tr>
                        <tr>
                            <td>Workbook Performance Metrics (Tableau Server Administrators only)</td>
                            <td>Lets site users collect metrics on how workbooks perform, such as how quickly they load
					To initiate recording, users must add a parameter to the workbook's URL. For more information, see <a href="https://help.tableau.com/current/server/en-us/perf_record_create_server.htm" target="_blank">Create a Performance Recording</a>.</td>
                        </tr>
                        <tr>
                            <td>Managed Keychain Clean Up (Tableau Server Administrators only)</td>
                            <td>Lets site administrators manage saved credential keychains for OAuth connections on the site. For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm#removing-unused-keychain-records" target="_blank">OAuth Connections</a>.</td>
                        </tr>
                        <tr>
                            <td>Automatically Suspend Extract Refresh Tasks</td>
                            <td>To save resources, Tableau can automatically suspend extract refresh tasks for inactive workbooks. This feature applies only to refresh schedules that run weekly or more often. For more information, see <a href="https://help.tableau.com/current/online/en-us/extract_auto_suspend.htm" target="_blank">Automatically Suspend Extract Refreshes for Inactive Workbooks</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Linked Tasks</p>
                                <p>(Tableau Server and Site Administrators only)</p>
                            </td>
                            <td>
                                <p>Lets Server administrators  enable users to schedule flow tasks to run one after the other. They can also enable users to trigger the scheduled flow tasks to run  using <span class="uicontrol">Run Now</span>.</p>
                                <p>This setting can be applied at the server level to include all sites on Tableau Server. The setting can be disabled  at the site level to include only specific sites.</p>
                                <p>If the setting is turned off after linked tasks are scheduled, any tasks that are running will complete and the scheduled linked tasks are hidden and no longer show on the <span class="uicontrol">Scheduled Tasks</span> tab.</p>
                                <p>For more information, see <a href="https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks" target="_blank">Schedule Linked Tasks</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a name="email_language"></a>Email Language (Tableau Cloud only)</td>
                            <td>Sets the default language for site invitation emails sent to new users. For more information, see <a href="https://help.tableau.com/current/online/en-us/email_language.htm" class="xref">Set the Language for Invitation Emails</a>.
                        </td>
                        </tr>
                        <tr>
                            <td>Email Settings (Tableau Server Administrators only)</td>
                            <td>Specifies the From address and message footer seen in automatic emails for alerts and subscriptions.</td>
                        </tr>
                        <tr>
                            <td>Site Invite Notification (Tableau Cloud only)</td>
                            <td>
						For sites with single-sign-on authentication, sends an invite email when new users are added to the site.
					</td>
                        </tr>
                        <tr>
                            <td>Site Logo (Tableau Cloud only)</td>
                            <td>Specifies the image that appears with the site name.</td>
                        </tr>
                        <tr>
                            <td>Start Page</td>
                            <td>Controls which site page appears when users sign in. By default, the Home page appears, but you can instead open All Projects, All Workbooks, or other pages. For more information, see <a href="https://help.tableau.com/current/online/en-us/maintenance_startpg.htm" target="_blank">Set the Default Start Page</a> in Tableau Cloud Help.<p class="note"><b>Note:</b> If you use Tableau Server, your administrator can override this site setting.</p></td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - Deployment (Tableau Cloud only)</td>
                            <td>
						Controls whether Tableau Pulse is available for all users, a group of users, or no users. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_set_up.htm#site-setting">Set Up Your Site for Tableau Pulse</a>.
					</td>
                        </tr>
                        <tr>
                            <td><a name="pulse-digest"></a>Tableau Pulse - Digest - Let users receive email and Slack digests and alerts (Tableau Cloud only)</td>
                            <td>Controls whether users can receive Tableau Pulse digests and alerts via different channels. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_set_up.htm#digest-time">Set Up Your Site for Tableau Pulse</a>.
					</td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - Digest - Digest start time (Tableau Cloud only)</td>
                            <td>Determines the time at which Tableau Pulse starts generating digests. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_set_up.htm#digest-time">Set Up Your Site for Tableau Pulse</a>.
					</td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - Digest - Weekly and monthly schedule (Tableau Cloud only)</td>
                            <td>Determines the day of week and day of month when weekly and monthly digests are generated. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_set_up.htm#digest-time">Set Up Your Site for Tableau Pulse</a>.
					</td>
                        </tr>
                        <tr>
                            <td>AI in Tableau (Tableau Cloud)</td>
                            <td>
                                <p>This section includes multiple settings that control whether generative AI is enabled for Tableau features.</p>
                                <p>Some generative AI features require Tableau+ and a connection to a Salesforce org with Einstein generative AI set up. For more information about how to turn on AI in Tableau features, see <a href="https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm" target="_blank">Turn On AI in Tableau for Your Site</a>.</p>
                                <p>To learn more about AI in Tableau, see <a href="https://help.tableau.com/current/tableau/en-us/about_tableau_gai.htm" target="_blank">AI in Tableau</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>AI in Tableau (Tableau Server)</td>
                            <td>
                                <p>This section includes multiple settings that control whether generative AI is enabled for Tableau features.</p>
                                <p>This feature, available starting in version 2025.3, enables you to connect to your own Large Language Model (LLM ) provider to turn on Tableau Agent in Tableau Server for Tableau Web Authoring and Tableau Prep. For more information see, <a href="https://help.tableau.com/current/server/en-us/sites_gai_server.htm" target="_blank">Turn on AI in Your Tableau Server Site</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Personalized Insight Ranking (Tableau Cloud only)</td>
                            <td>
                                <p>Controls whether users can provide thumbs-up or thumbs-down feedback on individual insights. When this setting is turned on and users provide feedback, that feedback is used by the Tableau Pulse insights platform to further personalize and rank the types of insights it shows to a user. </p>
                                <p>This setting is independent of the setting to deploy Tableau Pulse. When Personalized Insight Ranking is turned off, users won't be able to submit thumbs-up or thumbs-down feedback on individual insights. For more information, see "Turn off Personalized Insight Ranking" in <a href="https://help.tableau.com/current/online/en-us/pulse_set_up.htm" target="_blank">Set Up Your Site for Tableau Pulse</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>User Visibility</td>
                            <td>Controls what user and group names are visible to other users. For more information, see <a href="https://help.tableau.com/current/online/en-us/user_visibility.htm" target="_blank">Manage User Visibility</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr>
                            <td>Availability of Ask Data</td>
                            <td>Controls whether Ask Data lenses are enabled or disabled  for data sources. Ask Data lets users query data using conversational language and automatically see visualizations. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm" target="_blank">Automatically Build Views with Ask Data</a> in Tableau user Help.</td>
                        </tr>
                        <tr>
                            <td>Availability of Explain Data</td>
                            <td>Controls whether site users with the appropriate permissions can run Explain Data and authors can access Explain Data Settings. For more information, see <a href="https://help.tableau.com/current/online/en-us/explain_data_control_access.htm" class="xref">Control Access to Explain Data</a>. To learn more about Explain Data, see <a href="https://help.tableau.com/current/online/en-us/explain_data.htm" class="xref">Discover Insights Faster with Explain Data</a>.</td>
                        </tr>
                        <tr>
                            <td>Automatic Access to Metadata about Databases and Tables</td>
                            <td>Automatically grants users certain capabilities to external assets using derived permissions. For more information, see <a href="https://help.tableau.com/current/online/en-us/dm_perms_assets.htm#derived_checkbox" target="_blank">Turn off derived permissions</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr>
                            <td>Sensitive Lineage Data</td>
                            <td>
						Specifies whether sensitive lineage data should be obfuscated or filtered when users don’t have the appropriate permissions to related metadata. For more information, see <a href="https://help.tableau.com/current/online/en-us/dm_perms_assets.htm#lineage_checkbox" target="_blank">Sensitive lineage data</a>.
					</td>
                        </tr>
                        <tr>
                            <td>Cross-Database Joins</td>
                            <td>Determines where the join process happens when joining data from multiple sources. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm#integration" target="_blank">Combine Tables from Different Databases</a> in Tableau user Help.</td>
                        </tr>
                        <tr>
                            <td>Extract Encryption at Rest (Tableau Server Administrators only)</td>
                            <td>Lets you encrypt .hyper extracts while they are stored on Tableau Server. Server administrators can enforce encryption of all extracts on their site or allow users to encrypt all extracts associated with particular published workbooks or data sources. For more information, see <a href="https://help.tableau.com/current/server/en-us/security_ear.htm" target="_blank">Extract Encryption at Rest</a>.</td>
                        </tr>
                        <tr>
                            <td>Tableau Support Access (Tableau Cloud only)</td>
                            <td>Allows Tableau Support technicians access to the site to help troubleshoot support cases. By default, this feature is disabled.

					For more information, see <a href="https://help.tableau.com/current/online/en-us/enable_support_access.htm" target="_blank">Enable Support Access</a>.</td>
                        </tr>
                        <tr>
                            <td>Sharing</td>
                            <td>
						Allows users to share items directly with other users. When an item is shared, the recipients get a notification and the item is added to their Shared with Me page. If this is not enabled, users can only copy a link to share. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/shareworkbooks.htm" target="_blank">Share Web Content</a> in Tableau user Help.
					</td>
                        </tr>
                        <tr>
                            <td>Comments</td>
                            <td>Controls whether users can add remarks in a Comments side pane for each view and @mention other Tableau users to notify them via email.

					For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/comment.htm" target="_blank">Comment on Views</a> in Tableau user Help.</td>
                        </tr>
                        <tr>
                            <td>Data-Driven Alerts</td>
                            <td>Lets users automatically receive emails when data reaches key thresholds. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm" target="_blank">Send Data-Driven Alerts</a> in Tableau user Help.</td>
                        </tr>
                        <tr>
                            <td>Subscriptions</td>
                            <td>Lets site users subscribe to views and receive regular emails of them. On Tableau Server, these options are available only if you first <a href="https://help.tableau.com/current/server/en-us/subscribe.htm" target="_blank">configure subscription settings</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <p><a name="data-quality-warnings-in-subscriptions"></a>High-Visibility Data Labels in View and Workbook Subscriptions</p>
                            </td>
                            <td>
                                <p>Controls whether subscriptions include relevant upstream high visibility data quality warnings and sensitivity labels in the email. On Tableau Server, these options are available only if you first <a href="https://help.tableau.com/current/server/en-us/subscribe.htm" target="_blank">turn on and configure subscriptions</a>. For more information on data quality warnings, see <a href="https://help.tableau.com/current/online/en-us/dm_dqw.htm" class="xref">Set a Data Quality Warning</a>. For more information on sensitivity labels, see <a href="https://help.tableau.com/current/online/en-us/dm_labels_sensitivity.htm" class="xref">Sensitivity Labels</a>.</p>
                                <p>Previously titled <span class="uicontrol">Data Quality Warnings in Subscriptions</span>.</p>
                                <p class="note"><strong>Note:</strong> Data quality warnings and sensitivity labels are a feature of Tableau Catalog, which is part of <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tagging</td>
                            <td>
					Specifies the number of tags that users can add to items. The default limit is 50 tags, and the maximum is 200. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/tags.htm" target="_blank">Use Tags</a>.</td>
                        </tr>
                        <tr>
                            <td>Recommendations for Views</td>
                            <td>
						Controls whether recommendations show on the site and whether the names of users who have looked at recommended items show on recommendation tooltips.
					<p class="note"><strong>Note:</strong> If you use Tableau Server, your administrator can disable Recommendations.</p></td>
                        </tr>
                        <tr>
                            <td>Request Access</td>
                            <td>
					Lets users send access requests to content or project owners. For more information, see <a href="https://help.tableau.com/current/online/en-us/Request_access.htm" target="_blank">Let Site Users Request Access to Content</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr>
                            <td>Metrics Content Type</td>
                            <td>Controls whether metrics are available on the site. When you turn metrics on, users can create metrics from views and metrics appear as a content type. When turned off, metrics won't appear on the site or continue to sync.  If you turn on metrics again, pre-existing metrics will reappear and resume refreshing. For more information, see "Set Up for Metrics" in <a href="https://help.tableau.com/current/online/en-us/metrics_admin.htm" target="_blank">Tableau Cloud Help</a> or <a href="https://help.tableau.com/current/server/en-us/metrics_admin.htm" target="_blank">Tableau Server Help</a>.
					<div class="note--warning"><p><strong>Retirement of the legacy metrics feature</strong></p><p>Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and  in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience  to track metrics and ask questions of your data. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm">Create Metrics with Tableau Pulse</a> to learn about the new experience and <a href="https://help.tableau.com/current/online/en-us/metrics_create.htm">Create and Troubleshoot Metrics (Retired)</a> for  the retired feature.</p></div></td>
                        </tr>
                        <tr>
                            <td>Web Page Objects and Web Images</td>
                            <td>Controls whether these Web Page and Image objects can display target URLs. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboards_create.htm#Be_security-savvy" target="_blank">Security for Web Page objects</a> in Tableau user Help.</td>
                        </tr>
                        <tr>
                            <td>Personal Space</td>
                            <td>Allows Creator and Explorer site users to  create and save content to a private Personal Space. When Personal Space is turned on, you can set user storage limits. For more information, see  <a href="https://help.tableau.com/current/online/en-us/personal_space.htm" class="xref">Create and Edit Private Content in Personal Space</a>.</td>
                        </tr>
                        <tr>
                            <td>Custom Domain</td>
                            <td>
                                <p>Allows you to use a custom domain to redirect traffic to your site. You can configure a subdomain, like <code>analytics.example.com</code>, for easier embedding and access to content. For more information, see <a href="https://help.tableau.com/current/online/en-us/custom_domain.htm" class="xref">Use a Custom Domain with Tableau Cloud</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td>Collections</td>
                            <td>Controls whether collections are available on the site. When you turn on collections, users can create collections to organize content and browse collections made available by other users. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/collections.htm">Organize Items in a Collection</a>.</td>
                        </tr>
                        <tr>
                            <td>Site Time Zone for Extracts</td>
                            <td>The default time zone for extract-based data sources in a site is Coordinated Universal Time (UTC). Site administrators can set a different time zone. For more information, see <a href="https://help.tableau.com/current/server/en-us/tz_for_extracts.htm" target="_blank">Set the Site Time Zone for Extracts</a> in Tableau Server Help or <a href="https://help.tableau.com/current/online/en-us/tz_for_extracts.htm#tz" target="_blank">Set the Site Time Zone for Extracts</a> in Tableau Cloud Help.</td>
                        </tr>
                        <tr>
                            <td>Extract Quota Limit Notifications</td>
                            <td>
						Sends email alerts to all site administrators when extract refresh jobs are canceled because of extract job capacity issues.
					</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Flow Parameters</p>
                                <p>(Tableau Server and Site Administrators only)</p>
                            </td>
                            <td>
                                <p>Enables users to schedule and run flows that include parameters.<br></p>
                                <p>Administrators can also enable flow parameters to accept any value. If this option is enabled, any flow user can enter any value in a parameter, potentially exposing data that the user should not have access to.</p>
                                <p>Starting in version 2023.2, administrators can enable system parameters that allow users to apply date or time  parameters to flow output names for file and published data source output types. When the flow is run, the  start time is automatically added to the flow output name.</p>
                                <p>Parameters can be entered in an input step for file name and path, table name, or when using custom SQL queries, in an output step for file name and path and table name, and in any step type for filters or calculated values.</p>
                                <p>Flow parameter settings can be applied at the server level to include all sites on Tableau Server. The settings can be disabled  at the site level to include only specific sites.</p>
                                <p>For more information about using parameters, see <a href="https://help.tableau.com/current/prep/en-us/prep_parameters.htm" target="_blank">Create and Use Parameters in Flows</a> in the Tableau Prep help.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Run Now</td>
                            <td>
						Controls who can run jobs manually using the Run Now option from the web, Rest API, and Tabcmd. By default, this option is selected to allow users to run jobs manually. Clear the check box if only administrators should be allowed to run jobs manually.
					<p class="note"><b>Note:</b> If you use Tableau Server, your administrator can disable this site setting.</p></td>
                        </tr>
                        <tr>
                            <td>Manage Notifications</td>
                            <td>
						Controls how site users can receive notifications for events such as extract jobs, flow runs, when another user shares content with them or mentions them in a comment. Notifications can be seen in their Tableau site via the notification center, sent by email, or sent to a Slack workspace. 
						When a notification is enabled, users can configure their notification preferences on their Account Settings page. 
					<p class="note"><b>Note:</b> If you use Tableau Server, your server administrator can disable this site setting.</p></td>
                        </tr>
                        <tr>
                            <td>Customize Email Notifications (Tableau Cloud only)</td>
                            <td>
                                <p>Controls whether email notifications for data-driven alerts and subscriptions to workbooks and views are sent using the Tableau email server or your own SMTP server. You can connect your custom mail server using standard basic authentication or modern OAuth 2.0 for Microsoft 365. When you use your own SMTP server, you can customize the email sender's name, email address, and domain for links in the notification emails. Added for Tableau Cloud in February 2024. For more information, see <a href="https://help.tableau.com/current/online/en-us/custom_smtp.htm">Use a Custom SMTP Server for Email Notifications</a> in Tableau Cloud Help.</p>
                                <p>Separately from the SMTP settings, you can control whether the email notifications sent to users for data-driven alerts and subscriptions include links. These links direct users to your Tableau site to see the content and manage the alert or subscription. A link to unsubscribe is always included in notification emails, regardless of whether this setting is on. Added for Tableau Cloud in June 2023.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Flow Subscriptions</td>
                            <td>Controls  whether flow owners can schedule and send emails with flow output data to themselves and others. When you allow flow subscriptions, you can control whether flow output data is included in the subscription email and whether flow output files are attached to the email. For more information, see <a href="https://help.tableau.com/current/online/en-us/prep_conductor_subscribe_to_flow.htm" class="xref">Notify Users of Successful Flow Runs</a></td>
                        </tr>
                        <tr>
                            <td>OAuth Clients Registry</td>
                            <td>
                                For a subset of connectors, you can register  a custom OAuth client to override pre-configured OAuth client settings. By registering a custom OAuth client, you enable new and existing connections to use the custom OAuth client instead of the default OAuth client. For more information, see <a href="https://help.tableau.com/current/online/en-us/protected_auth.htm#custom_oauth_server" target="_blank">Configure Custom OAuth</a>.
                            </td>
                        </tr>
                        <tr>
                            <td><a name="pat"></a>Personal Access Tokens (Tableau Cloud only)</td>
                            <td>Controls whether personal access tokens (PATs) creation is enabled for all users, a group of users, or no users. Also allows PATs expiration period to be customized. Changes to these settings apply only to new PATs. Existing PATs remain valid and unchanged. For more information about PATs, see <a href="https://help.tableau.com/current/online/en-us/security_personal_access_tokens.htm" target="_blank">Personal Access Tokens</a>.
					</td>
                        </tr>
                        <tr>
                            <td>View Acceleration</td>
                            <td>Controls whether Creator and Explorer site users can accelerate the views in their <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> workbooks for faster loading times. When you allow view acceleration, you can set a maximum number of views to be accelerated, and you can choose to automatically suspend acceleration for views that repeatedly fail the acceleration task. For more information, see <a href="https://help.tableau.com/current/server/en-us/data_acceleration.htm">View Acceleration</a>.
                    </td>
                        </tr>
                        <tr>
                            <td><a name="assertions"></a>Assertions for Group Membership</td>
                            <td>
                                <p>Enables local group membership to be controlled and managed by your SSO IdP or through a Tableau connected app by dynamically asserting group membership when a user authenticates to <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>. Requires additional configuration in the SAML assertion, OIDC assertion, or JSON web token (JWT). For more information, see <a href="https://help.tableau.com/current/online/en-us/to_add_users_groups.htm#assertions" class="xref">Dynamic group membership using assertions</a>.
						</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a name="group_sets"></a>Group Sets</td>
                            <td>Enables the <span class="uicontrol">Group Sets</span> page and the ability to create group sets. Group sets can be used by certain users (site admins, project owners, and content owners) to apply permission rules that require users to be members of all groups in the group set to access content whose permissions are dependent on the group set. For more information, see <a href="https://help.tableau.com/current/online/en-us/group_sets.htm" class="xref">Work with Group Sets</a>.</td>
                        </tr>
                        <tr>
                            <td><a name="block_non_extracts"></a>Block Non Extract</td>
                            <td>
                                <p>When enabled, embedded data source <em>files</em> that are not extracts  cannot be uploaded. These include but are not limited to files such as <code>.csv</code>, <code>.xls</code>, and <code>.txt</code> that are not covered by extract encryption.<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>Recycle Bin</td>
                            <td>Controls whether Recycle Bin is turned on for a site, allowing admins and authors with Explorer (can publish) or Creator licenses to restore previously deleted projects, workbooks, and data sources for a selected period of time. For more information, see <a href="https://help.tableau.com/current/online/en-us/recycle_bin.htm">Recycle Bin</a>.</td>
                        </tr>
                        <tr>
                            <td>Explore in Tableau (Tableau Cloud only)</td>
                            <td>Allows external <a href="https://www.tableau.com/partners" target="_blank">Tableau partners</a> to forward their users directly into a Tableau Cloud web authoring experience. When this capability is enabled, a new workbook connects to a data source from the user's data platform, letting them start their data analysis more quickly. For more information, see the <a href="https://help.tableau.com/current/api/explore-tableau/en-us/index.html" target="_blank">Explore in Tableau API</a> Help.</td>
                        </tr>
                    </tbody>
                </table>

## Authentication tab (Tableau Cloud)

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Setting</b>
                            </td>
                            <td><b>Description</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Authentication Types</td>
                            <td>Specifies how users can sign in to the site, and how they access it after signing in the first time. Authentication verifies a user’s identity.

					For more information, see <a href="https://help.tableau.com/current/online/en-us/security_auth.htm" target="_blank">Authentication</a>.</td>
                        </tr>
                        <tr>
                            <td><a name="default_auth"></a>Default Authentication Type for Embedded Views</td>
                            <td>Specifies how users can sign in to embedded views. By default, Tableau authentication is selected.
                        <p>Starting in December 2026 (Tableau 2026.3), you can set how users sign in to embedded views: pop-up window or iFrame (less secure).</p></td>
                        </tr>
                        <tr>
                            <td><a name="user-attributes"></a>Control User Access in Authentication Workflows</td>
                            <td>Enables user attribute functions used in  content to accept the passing of user attributes from a  JSON Web Token (JWT) through connected apps, OIDC claims, or SAML XML&nbsp;response. The user attributes are passed to Tableau to customize and control the data that can be shown to a user at runtime. For more information, see <a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html" target="_blank">Embedding API v3</a> Help, <a href="https://help.tableau.com/current/online/en-us/openid_auth_server_config.htm#user_attributes" target="_blank">OIDC</a> or <a href="https://help.tableau.com/current/online/en-us/saml_config_site.htm#user_attributes" target="_blank">SAML</a> topics.</td>
                        </tr>
                        <tr>
                            <td>System for Cross-domain Identity Management (SCIM)</td>
                            <td>
						Allows you to manage users on the site through a third-party identity provider (IdP). When enabled, the Base URL and Secret boxes are populated with values to use in the IdP SCIM configuration.

						For more information, see <a href="https://help.tableau.com/current/online/en-us/scim_config_online.htm" target="_blank">Automate User Provisioning and Group Synchronization through an External Identity Provider</a>.
					</td>
                        </tr>
                        <tr>
                            <td>Connected Clients</td>
                            <td>
						Allows Tableau clients such as Tableau Mobile, Tableau Bridge, and others to stay authenticated to the server after a user provides sign-in credentials the first time.

						When turned off, users are required to sign in explicitly each time they visit Tableau Cloud.

						For more information, see <a href="https://help.tableau.com/current/online/en-us/to_connected_clients.htm" target="_blank">Access Sites from Connected Clients</a>.
					</td>
                        </tr>
                    </tbody>
                </table>

## Bridge tab (Tableau Cloud)

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Setting</b>
                            </td>
                            <td><b>Description</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Client Not Running Notifications</td>
                            <td>Sends email alerts to data source owners when a client appears to be disconnected from the site.</td>
                        </tr>
                        <tr>
                            <td>Pooling</td>
                            <td>
					Distributes live queries and refresh jobs across all clients in Bridge pools. For more information, see <a href="https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm" target="_blank">Configure and Manage the Bridge Client Pool</a>.</td>
                        </tr>
                        <tr>
                            <td> Private Network Allowlist</td>
                            <td>
                                <p>Add and manage domains that enable dedicated Bridge pool access to private network data on behalf of Tableau Cloud.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Extensions tab

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Setting</b>
                            </td>
                            <td><b>Description</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Dashboard and Viz Extensions</td>
                            <td>Manage and control dashboard and viz extensions. Dashboard extensions are web applications that run in custom dashboard zones and can interact with the rest of the dashboard.
					Viz extensions are web applications that support new viz types. For more information, see "Manage Dashboard and Viz Extensions"&nbsp;in <a href="https://help.tableau.com/current/online/en-us/dashboard_extensions_server.htm" target="_blank">Tableau Cloud Help</a> or <a href="https://help.tableau.com/current/server/en-us/dashboard_extensions_server.htm" target="_blank">Tableau Server Help</a>.</td>
                        </tr>
                        <tr>
                            <td>Analytics Extensions</td>
                            <td>Enables a set of functions that your users can use to pass expressions to analytics extensions for integration with R and Python.
					For more information, see "Configure Connection with Analytics Extensions" in <a href="https://help.tableau.com/v0.0/online/en-us/config_r_tabpy_tol.htm" target="_blank">Tableau Cloud Help</a> or <a href="https://help.tableau.com/current/server/en-us/config_r_tabpy.htm" target="_blank">Tableau Server Help</a>.</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep Extension</td>
                            <td>
                                <p>When authoring flows on the web, enables users to apply Einstein Discovery-powered models to their flows  to bulk score predictions for their  data. </p>
                                <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configure Einstein Discovery Integration</a> in the Tableau Server help.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Integrations tab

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
                            <td>Slack Connectivity </td>
                            <td>
                                <p>Displays connections between a Slack workspace and the Tableau site. When connected, Tableau site users can see their Tableau notifications in the connected Slack workspace. 

						</p>
                                <p>In Tableau Cloud, you can request that the Slack workspace administrator install the Tableau for Slack app, then finalize the connection once installed. For more information, see <a href="https://help.tableau.com/current/online/en-us/slack_admin.htm" class="xref">Integrate Tableau with a Slack Workspace</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Analytics Extensions</td>
                            <td>Enables a set of functions that your users can use to pass expressions to analytics extensions for integration with R and Python.
					For more information, see "Configure Connection with Analytics Extensions" in <a href="https://help.tableau.com/v0.0/online/en-us/config_r_tabpy_tol.htm" target="_blank">Tableau Cloud Help</a> or <a href="https://help.tableau.com/current/server/en-us/config_r_tabpy.htm" target="_blank">Tableau Server Help</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Publish to Salesforce</p>
                                <p>(Beta on <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> and <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>)</p>
                            </td>
                            <td>Allows site users to publish views to a Salesforce app.
					<p>When a view is published to Salesforce, anyone with access to the selected app can see that the content exists. However, only those signed in with existing Tableau permissions can see the view. For more information, see <a href="https://help.tableau.com/current/online/en-us/publish_to_salesforce.htm">Publish Views to Salesforce (Beta)</a>.</p></td>
                        </tr>
                    </tbody>
                </table>

## Connected Apps tab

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
                            <td>Connected Apps </td>
                            <td>
                                <p>
                                    <br>
                                    Create and manage Tableau connected apps, or explicit direct trust or OAuth 2.0 trust relationship between your Tableau Cloud site and custom applications and programmatically authorize access to the Tableau REST&nbsp;API on users' behalf using JSON&nbsp;web tokens (JWTs).  For more information, see <a href="https://help.tableau.com/current/online/en-us/connected_apps.htm" target="_blank">Use Tableau Connected Apps for Application Integration</a> in the Tableau Cloud Help.
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Mobile tab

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
                            </td>
                            <td>Some security policies are enabled automatically and cannot be disabled. Mobile security policies are not available for MAM versions of Tableau Mobile.</td>
                        </tr>
                        <tr>
                            <td>Jailbreak Detection</td>
                            <td>Controls whether a Tableau Mobile app user with a device that has been "jailbroken"&nbsp;or "rooted" is allowed to access content on Tableau, and what level of response occurs when a jailbroken or rooted device is detected.  For more information, see <a href="https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.</td>
                        </tr>
                        <tr>
                            <td>Malware Detection (Android only)</td>
                            <td>Controls whether malware detection is enabled for mobile devices, and what level of response occurs when malware is detected.  For more information, see <a href="https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.
					<blockquote><p>[!IMPORTANT]</p><p>In September 2025, Tableau Mobile retired support for the malware detection setting. The malware detection setting was removed from the Tableau Cloud settings page in September 2025 and from the Tableau Server settings page in Tableau Server version 2025.2.3. Any configuration of the malware detection setting on previous versions of Tableau Server has no effect on the Tableau Mobile app.</p></blockquote></td>
                        </tr>
                        <tr>
                            <td>Maximum Days Offline Without Policy Refresh </td>
                            <td>Controls whether there is a maximum number of days a mobile device can be offline and still use the app.  For more information, see <a href="https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                        </tr>
                        <tr>
                            <td>Prevent Debugging </td>
                            <td>Controls whether debuggers are prevented on mobile devices.  For more information, see <a href="https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                        </tr>
                        <tr>
                            <td>Screen Sharing and Screenshots (Android only)</td>
                            <td>Controls whether a Tableau Mobile user is able to take screenshots or use screen sharing while in the app.  For more information, see <a href="https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm" class="xref">Tableau Mobile App Security Settings</a>.<br></td>
                        </tr>
                    </tbody>
                </table>