---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ad165345374067b089b498d8b494ba46bddaf3787907a0cbb30949e33e95506
title: Add a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_add_a_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_a_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 189324e5aba63c909ec2ad3227052defb63a27758aa2d12feb7aa43127424cf5
description: Send a Notification When a Status Mismatches .
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add a Decision Table

Send a Notification When a Status Mismatches .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122866e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122866e69 ">To edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122866e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. On the flow canvas, under Start, select **+**.
2. Select **Decision**.
3. For the label, enter Is Agent Out of Adherence?.
4. Create an outcome named Out of Adherence.
5. Set Condition Requirements to **All Conditions Are Met (AND)**.
6. Add these conditions.
    
      
    | Resource | Operator | Value |
    | --- | --- | --- |
    | `{!$Record.CurrentStatus}` | Does Not Equal | `{!$Record.TargetStatus}` |
    | `{!$Record.CurrentStatus}` | Is Null | False |
    | `{!$Record.TargetStatus}` | Is Null | False |
7. Set the default outcome label to In Adherence - No Notification.
8. To set notification recipients, under the **Out of Adherence** element, click **+.**, add an **Assignment** element, and Name it `Set Notification Recipients`.
9. Specify these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d122866e248-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d122866e248-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d122866e248-option" id="d122866e259">Field</th>

            <td style="vertical-align:top;" headers="d122866e248-desc d122866e259">Value</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e248-option" id="d122866e268">Variable</th>

            <td style="vertical-align:top;" headers="d122866e248-desc d122866e268">
              <p><code><code>NotificationRecipients</code></code></p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e248-option" id="d122866e280">Operator</th>

            <td style="vertical-align:top;" headers="d122866e248-desc d122866e280">
              <p>Add</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e248-option" id="d122866e292">Value</th>

            <td style="vertical-align:top;" headers="d122866e248-desc d122866e292">
              <p>Salesforce User ID of the notification recipient</p>
            </td>

          </tr>
        </tbody></table>
10. To get the custom notification ID, add a **Get Records** element, name it as Get Notification ID, select the Custom Notification Type object, and specify these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d122866e312-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d122866e312-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d122866e312-option" id="d122866e323">Field</th>

            <td style="vertical-align:top;" headers="d122866e312-desc d122866e323">DeveloperName</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e312-option" id="d122866e332">Operator</th>

            <td style="vertical-align:top;" headers="d122866e312-desc d122866e332">Equals</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e312-option" id="d122866e341">Value</th>

            <td style="vertical-align:top;" headers="d122866e312-desc d122866e341">
              <p><code><code>Out_of_Adherence_Notification</code></code></p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d122866e312-option" id="d122866e355"> Records to Store</th>

            <td style="vertical-align:top;" headers="d122866e312-desc d122866e355">Only the first record</td>

          </tr>
        </tbody></table>
    
    This retrieves the notification type we created in Step 1.