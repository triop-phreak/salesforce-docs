---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 767c26a019c2bb8dba0609de92dd720e16d10fd7e543d28a73aaa624ac111e24
title: Turn On Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7370bd615c863634eb288669b98f4c1d2f5414fad7c8d085f0d839197195523
description: Enable Einstein Conversation Insights from the General Settings page in Setup. You can also use the new Salesforce Go experience to access more settings from a single location.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Einstein Conversation Insights

Enable Einstein Conversation Insights from the General Settings page in Setup. You can also use the new Salesforce Go experience to access more settings from a single location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49443e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e82 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Einstein Conversation Insights in the Quick Find box, then select **General Settings**.
    
    To use the new Salesforce Go experience, select Salesforce Go from the Setup dropdown and navigate to the Einstein Conversation Insights feature.
2. Turn on Conversation Insights.
    
    The Conversation Insights Readiness indicator displays when the related dashboards are available. This process can take some time, so continue with the next steps until they’re available. Do not turn the toggle off and on again during this time.
    
    **Troubleshooting Dashboard Creation Issues**
    
    You can resolve some dashboard creation problems from the Analytics Setup page. For more persistent issues, reach out to Salesforce Customer Support.
    
    From Setup, enter Analytics in the Quick Find box, then select **Auto-Installed Apps** under the Apps section.
    
    If the Conversation Intelligence app isn’t successfully installed, click the Requests tab. Select the drop-down menu for the Conversation Intelligence request and click View Log.
    
    The log describes what caused the Analytics app installation to fail. Resolve the issue then retry the installation from the drop-down menu.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49443e169">Error Message</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49443e172">Related Issue and Solution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e169 ">Something went wrong while executing the Sync_Lead node: Field [ScoreIntelligenceId]
                  is not available. Verify that the field exists and that the Analytics Cloud Integration
                  User profile has Read level access on the field. </td>

                <td data-label="Related Issue and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e172 ">
                  <p>Some fields aren’t accessible for reporting. Make sure Data Sync is enabled and have
                    your Analytics admin (with a CRM Analytics Growth Admin or CRM Analytics Plus Admin
                    license) open up field visibility from Analytics Data Manager.</p>
                  <p>Data Sync is enabled by
                    default in most orgs, but you may need to turn it on. From Setup, enter
                    <kbd>Analytics</kbd> in the <samp class="parmname">Quick Find</samp> box, then select
                    <strong class="uicontrol">Settings</strong>. Select Enable Data Sync and Connections if it’s not
                    enabled and save your changes.
                  </p>
                  <p style="margin-bottom:0;">If you’re an Analytics admin, navigate to the
                    Connect node in the Analytics Data Manager and open the related object in the SFDC_LOCAL
                    connection. Address problems of field visibility based on the errors reported, and retry
                    the installation from the Auto-Installed Apps page.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e169 ">Something went wrong while executing the Sync_Lead node: Field [ScoreIntelligenceId]
                  is not available. Verify that the field exists and that the Analytics Cloud Integration
                  User profile has Read level access on the field.</td>

                <td data-label="Related Issue and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e172 ">
                  <p>This error can occur if Lead Scoring was turned on-and-off in sandbox, and this
                    sandbox environment was copied to production prior to enabling Einstein Conversation
                    Insights.</p>
                  <p style="margin-bottom:0;">Turn Lead Scoring back on in your production environment to fix this
                    issue.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e169 ">Something went wrong while executing the Sync_Lead node: Fields [FirstEmailDateTime,
                  FirstCallDateTime] are not available. Verify that the fields exists and that the Analytics
                  Cloud Integration User profile has Read level access on the fields.</td>

                <td data-label="Related Issue and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d49443e172 ">
                  <p>This error can occur if Sales Engagement was turned on-and-off in sandbox, and this
                    sandbox environment was copied to production prior to enabling Einstein Conversation
                    Insights.</p>
                  <p style="margin-bottom:0;">Turn Sales Engagement back on in your production environment to fix this
                    issue.</p>
                </td>

              </tr>
            </tbody>
          </table>

Enabling ECI creates a dataflow available in Analytics Studio. The dataflow for the dashboards is set to run every eight hours by default. To modify the dataflow settings, go to **Analytics Studio** from the App Launcher. Click **Data Manager** from the menu on the left, and then **Manage Dataflows** at the bottom of the menu. Select the **Dataflows** tab. You can update the schedule by selecting **Schedule** in the dropdown for the Conversation Intelligence Call Insights Dataflow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We highly recommend that any scheduling updates be done by a Salesforce admin or a user with the Conversation Insights for Sales permission set. The ECI Analytics dataflow requires sufficient levels of access to the organization's data, and these dataflows run in the context of the user who last scheduled the dataflow. If the schedule is updated by a user with limited access, data such as mentions may be missing from the dashboard.

Turning off Einstein Conversation Insights deletes the Conversation Insights dashboard and related datasets from Analytics. If you decide to turn on Conversation Insights later, it takes time to create the dashboard again.