---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6095fe582fb9706498e5a30074c2b56b135b97c4feea4e640e371c268fa1f24
title: Choose the Frequency for Distributing Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_manager_targets_distribution_frequency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_distribution_frequency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d7d9ad456c82b61b3a7b329c7449756b1f939d2beeee0f8711c255a4d9e6f07
description: Select the frequency of the periods by which the account manager targets are distributed when an account manager distributes targets by period. The value of a target is automatically divided among all the periods with the selected frequency equally. Account managers can update the distributed target values in different periods.
products:
  - Manufacturing
release: "264"
---
# Choose the Frequency for Distributing Account Manager Targets

Select the frequency of the periods by which the account manager targets are distributed when an account manager distributes targets by period. The value of a target is automatically divided among all the periods with the selected frequency equally. Account managers can update the distributed target values in different periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18069e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18069e66 ">To modify target distribution frequency:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18069e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Account Manager Targets, and then select **Account Manager Targets**.
2. In the Distribution Frequency section, select a period type.
    
    - Monthly
    - Quarterly
    - Yearly
    
    The default period type is Monthly.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important If you change the distribution frequency, the new frequency will only apply to the targets created after the change.
    
    ![Select distribution frequency for account manager targets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_distribution_frequency.png)

#### See Also

- [Distribute Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5 "You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.")