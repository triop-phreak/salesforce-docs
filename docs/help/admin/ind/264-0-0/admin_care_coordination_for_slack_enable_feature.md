---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da6084e633cc158d41c0ccd55191e7885a8384f5a651651ae4a8874c4804456f
title: Enable Care Coordination for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_enable_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_enable_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1ac0b2de5e9fa7e6a3b64e277b206bdd45bd284768c3a35196b892d4992dbec
description: Before your users can use the Care Coordination for Slack app, you must integrate Slack with Salesforce and enable the app.
products:
  - Health
release: "264"
---
# Enable Care Coordination for Slack

Before your users can use the Care Coordination for Slack app, you must integrate Slack with Salesforce and enable the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52988e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52988e60 ">To configure and enable features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52988e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Integrate Slack with Salesforce.
    1. In Salesforce, from Setup, enter Slack in the Quick Find box, and then select **Initial Slack Setup**.
    2. Select the option to Integrate Slack and Salesforce.
    3. Review and accept the terms and conditions.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
        
        Important You can’t withdraw your acceptance, so be sure to thoroughly review the terms and conditions before accepting.
2. Enable the Care Coordination for Slack app in your Salesforce org.
    1. In the Quick Find box, enter Care Coordination for Slack Settings, and select **Care Coordination for Slack Settings**.
    2. Enable **Care Coordination for Slack**.
3. Go to the [Care Coordination for Slack app page](https://sf-mc.slack.com/apps/A036TGJ70F7-care-coordination-for-slack?tab=more_info) and install the app in your organization’s workspace.

To receive notifications on Slack, a users' Slack user profiles must be connected with their Salesforce IDs. Ask your users to click **Connect** from the Home tab in the Care Coordination for Slack app.