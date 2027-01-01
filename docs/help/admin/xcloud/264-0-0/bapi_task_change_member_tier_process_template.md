---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a89ae3896e1a4e95c5f446d369fd466ebad13fbe2a1144572f2b6615cb17f8e1
title: Create a Process Using the Change Member Tier Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_change_member_tier_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_change_member_tier_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b8f80ed99656f582623f4be061efa500998c4aac3f2d8f5d6ba97cc51bff8e
description: The Change Member Tier process template contains a rule and a set of parameters that upgrade or downgrade a Loyalty Program Member of the Loyalty Tier Group. You can create a process using the template and extend it based on your requirements.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using the Change Member Tier Process Template

The Change Member Tier process template contains a rule and a set of parameters that upgrade or downgrade a Loyalty Program Member of the Loyalty Tier Group. You can create a process using the template and extend it based on your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64861e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64861e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64861e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template** and click **Next**.
6. Select **Change Member Tier** template and click **Next**.
7. Enter a name for the loyalty program process.
8. Select the Loyalty Tier Group of your loyalty program.
9. Save your changes.

A loyalty program process is created and it contains rule named Change Member Tier. The process also contains parameters that are used in the rule.

You can update the Change Member Tier rule step based on your requirements or create additional rules for the process.

#### See Also

- [_Loyalty Management Developer Guide_: Update Member Tier](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_update_tier.htm)