---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95daa70e574af4aef2734dd630c878de4fb68c0f01ec69d85c8d3436a80cacd
title: Add Resources to the Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_add_resources_to_the_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_resources_to_the_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62416488d2958b9af3b73f23b9eab2cb4bc2ef8a2d3143c8d11b90460c1c4d0
description: Configure resources to store flow variables.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Resources to the Flow

Configure resources to store flow variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14599e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14599e69 ">To edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14599e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

- In the **Flow Builder** go to Manager and click **New Resource**.

1. Create variable for the Notification Recipients with these settings:
    
     
    | Field | Value |
    | --- | --- |
    | API Name | NotificationRecipients |
    | Data Type | Text |
    | Allow multiple values (collection) | Checked |
    | Available for input/output | Unchecked |
    
    This stores the users who receive desktop notifications.
2. Create Notification Title with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d14599e182-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d14599e182-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d14599e182-option" id="d14599e193">Field</th>

            <td style="vertical-align:top;" headers="d14599e182-desc d14599e193">Value</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e182-option" id="d14599e202">Resource Type</th>

            <td style="vertical-align:top;" headers="d14599e182-desc d14599e202">Text Template</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e182-option" id="d14599e211">API Name</th>

            <td style="vertical-align:top;" headers="d14599e182-desc d14599e211">
              <p><code>NotificationTitle</code></p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e182-option" id="d14599e222">View As</th>

            <td style="vertical-align:top;" headers="d14599e182-desc d14599e222">Plain Text</td>

          </tr>
        </tbody></table>
    
    ```
    WARNING!! Out of Adherence!!!
    ```
3. Create a a Notification Body with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d14599e242-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d14599e242-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d14599e242-option" id="d14599e253">Field</th>

            <td style="vertical-align:top;" headers="d14599e242-desc d14599e253">Value</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e242-option" id="d14599e262">Resource Type</th>

            <td style="vertical-align:top;" headers="d14599e242-desc d14599e262">Text Template</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e242-option" id="d14599e271">API Name</th>

            <td style="vertical-align:top;" headers="d14599e242-desc d14599e271">
              <p><code><code>NotificationBody</code></code></p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e242-option" id="d14599e283">View As</th>

            <td style="vertical-align:top;" headers="d14599e242-desc d14599e283">Plain Text</td>

          </tr>
        </tbody></table>
    
    ```
    {!$Record.ServiceResourceName} is out of adherence at {!$Record.CreatedDate}. Required state: {!$Record.TargetStatus}, actual state: {!$Record.CurrentStatus}.
    ```
    
    This automatically displays the agent's name, required status, actual status and time of the event.
4. Create a Text Template for the Slack notification with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d14599e309-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d14599e309-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d14599e309-option" id="d14599e320">Field</th>

            <td style="vertical-align:top;" headers="d14599e309-desc d14599e320">Value</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e309-option" id="d14599e329">View As </th>

            <td style="vertical-align:top;" headers="d14599e309-desc d14599e329">Plain Text</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d14599e309-option" id="d14599e338">API Name</th>

            <td style="vertical-align:top;" headers="d14599e309-desc d14599e338">
              <p><code><code>SlackAdherenceAlert</code></code></p>
            </td>

          </tr>
        </tbody></table>
    
    ```
    OUT OF ADHERENCE ALERT
          ━━━━━━━━━━━━━━━━━━━━
          
          *Agent:* {!$Record.ServiceResourceName}
         *Scheduled Status:* {!$Record.TargetStatus}
        *Actual Status:* {!$Record.CurrentStatus}
        *Detected:* {!$Record.CreatedDate}
          
          ━━━━━━━━━━━━━━━━━━━━
        *ACTION REQUIRED*
          Please review the agent's presence status and investigate the adherence mismatch.
          
          _Automated notification from Salesforce_
    ```
    
    This gives our Slack alerts a more structured layout, making them easier for the monitoring team to read.
    
    Keep this template as plain text. Slack uses the asterisks (\*) and underscores (\_) to format text.