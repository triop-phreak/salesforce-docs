---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79a4fd656e0fc7fbe81923d94b7b626940b58e48f7266eb8f72da1d665085ab
title: Switch to Autopilot for Agentforce Pipeline Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_migrate_new_field_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_migrate_new_field_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b83b5fae0523b91e3a6d981b9ab9fb0b6c0e34eec46f95d69af33e6b5f3abf7
description: Recreate your field updates, turn off the legacy suggestions flow, and update sharing settings for Agentforce Pipeline Management Autopilot.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Switch to Autopilot for Agentforce Pipeline Management

Recreate your field updates, turn off the legacy suggestions flow, and update sharing settings for Agentforce Pipeline Management Autopilot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4280e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4280e74 ">To access Agentforce Pipeline Management Autopilot:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4280e74 ">Sales Management User permission set group</td>

          </tr>
        </tbody>
      </table>

The original version of automated field updates for Pipeline Management used managed flows in Flow Builder, including the Process Field Update Suggestions flow, and was limited to the Next Step and Stage fields plus up to five custom fields configured by hand. The new Autopilot for Pipeline Management replaces that flow-based setup with a new setup where you configure automated field updates for any standard or custom opportunity field. When you switch your org to the new version, complete these steps so that your sharing settings and field update configuration is accurate and updated for your sellers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note This switch can't be undone, and it's recommended that you test in a sandbox first.

1. Switch to Autopilot: In **Salesforce Go** go to **Agentforce Pipeline Management**. Click **Get Started** next to **Switch to Autopilot**. Review what to expect: your custom fields and flows don't carry over, and the Next Step and Stage fields turn on automatically. Select **I understand this change can't be undone**, then click **Switch**.
2. Recreate your field updates: Click **Set it Up** next to **Recreate Your Field Updates**. In the **Manage Opportunity Field Updates** window, activate the fields you want the agent to keep updated. Select the opportunity fields that you want to keep up to date, and choose whether each field is updated automatically or gets suggestions that sales reps review and accept. Then write output instructions that describe what each update includes, along with its format and length. Ensure the fields you want to be updated are **Active** in the **Status** column. The Next Step and Stage fields turn on automatically after you finish this step.
3. Turn off the Process Field Update Suggestions flow: Click **Set it Up** next to **Turn Off the Process Field Update Suggestions Flow** and deactivate the flow. Complete this step after you recreate your field updates. Keeping the original flow active until then makes sure it keeps generating suggestions, so nothing is missed during your switch. Deactivating the flow afterward also prevents duplicate suggestions for your sellers.
4. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)
    
    Note If your sellers still need the existing suggestions from the deactivated flow, wait to change this setting until 30 days after you turn off the flow. Those suggestions expire automatically 30 days after deactivation. Changing the setting sooner hides suggestions that your sellers haven't used yet.
    
    Review permissions for field update suggestions: Click **Set it Up** next to **Review Permissions for Field Update Suggestions**. In **Sharing Settings**, set **Default Internal Access** to **Private** for **AI-Generated Action Item**. This setting hides the suggestions that the deactivated Process field Update Suggestions flow already created.
5. (Optional) If you use Sales Methodology suggestions and set sharing to Private, turn on methodology criteria suggestions: Click **Set it Up** next to **Turn on Methodology Criteria Suggestions** and complete the step in the Sales Methodology setup. If you receive an error, turn off the existing methodology flow first.

Review and customize Pipeline Management to align with your sales team's process. See [Set Up Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_new.htm&release=264.0.0&type=5 "Set up Agentforce Pipeline Management to save your sales team time and effort. Pipeline Management provides your sales reps timely, data-informed suggestions to keep moving deals forward.") for more information.