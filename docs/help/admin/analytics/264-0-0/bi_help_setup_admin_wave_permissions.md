---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e11d6d8217c9eca99f096d7f70081d24bb98d4a79a3e33ba6387a22d8c47d97f
title: Set Up Salesforce Permissions for the Event Monitoring Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_help_setup_admin_wave_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_admin_wave_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c91cb723643f3495f026749b7b4bc1499795a0ac3661646cca57ec92e2e8074
description: Set up your org to use the Event Monitoring Analytics App by enabling CRM Analytics, assigning permission set licenses, and then creating and assigning permission sets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Permissions for the Event Monitoring Analytics App

Set up your org to use the Event Monitoring Analytics App by enabling CRM Analytics, assigning permission set licenses, and then creating and assigning permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136213e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">To create and manage Event Monitoring Analytics Apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">Access Event Monitoring Analytics Templates and Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e25 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note As part of Event Monitoring, you also get the Event Monitoring Analytics App. Use this app to upload and access only the data provided to you as part of your subscription. Please prevent your users from using the app to upload or access any other data. Salesforce sometimes monitors such usage. The Event Monitoring Analytics App is available in English only. If you have an CRM Analytics Growth license, you can access dashboards in the Event Monitoring app.

Each Event Monitoring Analytics Apps license provides access to Event Monitoring Analytics to up to 10 users. The table shows data storage limits for the app. If you require more data, you can purchase Analytics Cloud - Additional Data Rows, which entitles you to an additional 100 million rows.

Event Monitoring Analytics App Data Storage Limits  
| License | Limit |
| --- | --- |
| Event Monitoring Analytics Apps | 50 million rows when used without CRM Analytics Growth license. Provides access to up to 10 users. |
| Analytics Cloud - Additional Data Rows | 100 million rows. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Event Monitoring Analytics App license data storage limits are contractual, not technical. Licensee agrees to strictly monitor the total number of data rows used by the CRM Analytics app to ensure successful dataflow updates. If your org has only one CRM Analytics app, and you have more than the licensed number of rows across all datasets, dataflows will fail. If you have multiple CRM Analytics apps (such as Event Monitoring Analytics and Service Analytics), data storage limits are pooled across the CRM Analytics apps and any app can consume storage without error.

The sample data for a particular event remains in the app until it’s overwritten with the data from an actual event. Event log file data is available for the past 30 days. If you have a Developer Edition org, it’s available for the last 24 hours.

Your org can use the Event Monitoring Analytics App with or without the CRM Analytics platform. The Event Monitoring Analytics app is available for free to any org with the paid Event Monitoring license. The Event Monitoring Analytics Apps license enables the following permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Event Monitoring Analytics App User Permissions">
          <caption>Event Monitoring Analytics App User Permissions</caption>
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136213e83">Permission</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136213e85">Function</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e83 ">Use CRM Analytics Templated Apps</td>
              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e85 ">
                <p>Enables access to all CRM Analytics templated apps, including the Event Monitoring
                  Analytics App. </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png" alt="Warning"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> This permission allows users to access event monitoring
                      data without requiring the View Event Log Files and API Enabled user permissions. It also
                      allows users to edit app assets if they have Editor or Manager rights to the app. Use
                      caution when assigning it.</div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e83 ">Access Event Monitoring Analytics Templates and Apps</td>
              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e85 ">Gives admins the ability to create Event Monitoring Analytics apps.</td>
            </tr>
            <tr class="">
              <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e83 ">Manage CRM Analytics Templated Apps</td>
              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e85 ">Gives admins the ability to create templated CRM Analytics apps for users in their
                orgs.</td>
            </tr>
            <tr class="">
              <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e83 ">Edit CRM Analytics Dataflows</td>
              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d136213e85 ">Enables admins to upload and download JSON for existing data flows.</td>
            </tr>
          </tbody>
        </table>

**Event Monitoring App Setup Process**

For best results, follow the steps for setting up the Event Monitoring Analytics app in the order shown.

1. **[Event Monitoring Analytics App Permission Set License and User Permissions](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_about_permission_set_license.htm&release=264.0.0&type=5)**  
    The Event Monitoring Analytics Apps permission set license enables the user permissions required to explore data with and manage the Event Monitoring Analytics app.
2. **[Identify Event Monitoring Analytics App User Types](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_user_types.htm&release=264.0.0&type=5)**  
    Identify Event Monitoring Analytics app user types and the tasks they perform to ensure that the setup process meets your team’s event monitoring analytics needs.
3. **[Enable CRM Analytics and Event Monitoring Integration with CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_enable_select_psl.htm&release=264.0.0&type=5)**  
    After Salesforce provisions you with the Event Monitoring Analytics Apps license, enable CRM Analytics and Event Monitoring.
4. **[Select User Permissions and Assign Users to Event Monitoring Analytics App Permission Sets](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_create_permsets.htm&release=264.0.0&type=5)**  
    Give your users access to Event Monitoring Analytics features by assigning one or more permission sets based on the capabilities they need.