---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0470dd09149e42a2904300479aa130b4f40322ee016d86ce50be99ba26884a94
title: Customize the Salesforce Lightning Flow Template for Leads and Referrals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_collaborate_leads_referrals_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_collaborate_leads_referrals_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b94f1b803c0c8ac113a3166a9fd241ca7977c55e353b569f27bb7e1413fa68
description: Send Slack notifications to users when a lead or referral is created by a user or when a lead or referral is assigned to a user. Salesforce provides a standard lightning flow template that you can use to send lead and referral Slack notifications. You can clone the template to customize it to suit your business process.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Customize the Salesforce Lightning Flow Template for Leads and Referrals

Send Slack notifications to users when a lead or referral is created by a user or when a lead or referral is assigned to a user. Salesforce provides a standard lightning flow template that you can use to send lead and referral Slack notifications. You can clone the template to customize it to suit your business process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4798e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4798e48 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4798e48 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4798e48 ">To run a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4798e48 ">Run Flows</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click New Flow, and then click **All + Templates**.
3. In the list of templates, select **Send Slack Notifications for Lead and Referral Creation and Assignment**, and then click **Create**.
4. Edit the Start element, and in Set Entry Conditions, update the conditions.
    1. Conditions Requirement Select **All conditions are met(AND)**.
    2. Field: Select **Internal Referrer**.
    3. Operator: Select **Is Null**.
    4. Value: Select **$GlobalConstant.False**.
    5. Click **Done**.
        
        ![Configure start](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_set_entry_configuration.png)
5. Edit the Creating or Assignment Decision element.
    1. Condition Requirements to Execute, update the value for the second condition.
    2. Value: Select **$Record**.
    3. Inside the brackets: Select **FSC9gs0\_\_ReferredByUser\_\_c**.
    4. Click **Done**.
        
        ![Edit decision](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_update_value.png)
6. Customize the flow according to your business requirements, and then save your changes.
7. Save and activate the flow.