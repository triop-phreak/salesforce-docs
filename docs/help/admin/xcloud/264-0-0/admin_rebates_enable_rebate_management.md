---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e856d0558f2cee4c45ca6b58c071a32197f593f8bedb2c909fae355a1e35b16
title: Enable Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_enable_rebate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_enable_rebate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac32619fbcac8a3bddcd49f22d236d635e6bd2f1f9701ec6c83e89b39d16be93
description: To access Rebate Management objects in your org, you must enable the feature in Setup. When you enable the feature, the predefined templates for Flow builder, Data Processing Engine, and Batch Management are also available for use. Rebate program managers can create programs and calculate payouts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enable Rebate Management

To access Rebate Management objects in your org, you must enable the feature in Setup. When you enable the feature, the predefined templates for Flow builder, Data Processing Engine, and Batch Management are also available for use. Rebate program managers can create programs and calculate payouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28295e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28295e66 ">To enable the feature</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28295e66 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Rebates, and then select **Rebates**.
2. Enable **Rebates**.
    
    ![Enable Rebate Management in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/enable_rebates.png)

The admin must assign the Rebate Management Admin permission set to their own user profile after enabling the feature.

#### See Also

- [Permission Sets for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_assign_permission_sets.htm&release=264.0.0&type=5 "Assign permission sets to users to give them access to objects, fields, and features for Rebate Management and related features. Permission sets extend users’ functional access beyond their user profiles but can’t take access away. You can assign multiple permission sets to a user.")