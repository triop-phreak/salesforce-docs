---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dd35fdd11efc637efa4b5c7cefbaf9df3212118325b37ced5c2862551f0adf6
title: Set Object Permissions in PRM for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_set_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_set_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 163ffc8e0c7645a0944bc0197287aaa29c8f3053e076e8e89d16315b71b34b3f
description: Connect your partner account managers (PAMs) with partners in partner channels. To let PAMs invite partners to channels in PRM for Slack, assign the required permissions in Slack Connect. To manage permissions, coordinate with your Slack Enterprise Grid admin.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Object Permissions in PRM for Slack

Connect your partner account managers (PAMs) with partners in partner channels. To let PAMs invite partners to channels in PRM for Slack, assign the required permissions in Slack Connect. To manage permissions, coordinate with your Slack Enterprise Grid admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience with Slack Apps in Salesforce Enabled</p>
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Slack Apps in
                Salesforce Enabled</p>
              <p style="margin-bottom:0;">Available in: Slack Enterprise Grid</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25322e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25322e58 ">To set object permissions</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25322e58 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In Slack Apps Setup, select **Verify Data Sharing Options**.
2. Select **Modify PRM for Slack Setting**.
3. Set the object permissions you want for PRM for Slack.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US)