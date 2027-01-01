---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dfc50d0a9ca706072f944b49d5836c5ee6d668aaa150f788f054985d426e6a6
title: Configure a Tier Assessment Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_simplified_tier_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_simplified_tier_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80aefff27ccb600bb3a3b52ea4a8386b885e01086c97b9b4ec200938ce34ae43
description: Loyalty program managers can define the minimum point balance that members require to be eligible for each tier in a tier group. A loyalty program process is automatically created based on the eligible point balance that the loyalty program manager has specified for each tier. The loyalty program process assesses and changes member tier based on the current qualifying point balance of members. If a member’s tier expiration date has passed, the process reassigns the member to the applicable tier based on their current point balance.
products:
  - Loyalty Management
release: "264"
---
# Configure a Tier Assessment Process

Loyalty program managers can define the minimum point balance that members require to be eligible for each tier in a tier group. A loyalty program process is automatically created based on the eligible point balance that the loyalty program manager has specified for each tier. The loyalty program process assesses and changes member tier based on the current qualifying point balance of members. If a member’s tier expiration date has passed, the process reassigns the member to the applicable tier based on their current point balance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77091e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77091e72 ">To add minimum eligible points for each tier:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77091e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

You can specify the minimum eligible point balance for one qualifying currency. To change member tier based on members’ point balance for two or more currencies, set up a custom process. If your loyalty program has multiple tier groups, generate a process for each tier group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The loyalty program process that’s generated for tier assessment is visible only in orgs where either the Loyalty Management - Growth or the Loyalty Management -Advanced license is enabled.

Before you add the eligible point balance for the tiers and generate the loyalty program process, review these considerations:

- You must regenerate the process if you:
    - Change the eligible point balance for any tier.
    - Change the name of any tier.
    - Add another tier to the tier group.
- You must generate a new process if you change the name of your tier group.
    
    You can deactivate and delete the process that was generated with the old tier group name.

1. On a loyalty program record, click **Setup**.
2. From the Loyalty Tier Groups related list, open the tier group for whose tiers you want to specify minimum eligible balances.
3. On the Loyalty Tiers related list, click **Manage Tier Eligibility**.
4. Enter the minimum eligible balances for the tiers.
    
    Ensure that the tier names only use alphanumeric characters.
5. Click **Generate Rules**.
    
    The loyalty program process, Change Tier, is generated and activated. The process contains the Change Tier of Eligible Members Based on Qualifying Point Balance rule. The rule consists of conditions and actions that get the details of the member’s current tier and current qualifying point balance. Next, the rule checks whether the member’s current qualifying point balance is eligible for a tier higher than their current tier. If the member is eligible for a higher tier and their tier expiration date isn’t in the past, the rule upgrades the member’s tier. If the member’s tier expiration date is in the past, the rule moves the member to the tier that they’re eligible for based on their current qualifying point balance.

After the process is generated, you can’t edit or delete it from the loyalty program process record. You can delete the process from the Manage tier eligibility window. To change the eligible point balance for a tier, edit the value on the Manage tier eligibility window and regenerate the process. To help you identify the process for each tier group, the process name consists of the name of the tier group that the process belongs to. You won’t be able to deactivate the process if the name of process is more than 50 characters.

The generated process can be run in real time as a child process of a TransactionJournal type process.

To run the process in batches, set up a Batch Management job. In the batch job, filter members eligible for tier upgrade by checking whether the Eligible for Tier Assessment checkbox is selected in the member’s Loyalty Program Member record. In the batch job, use the Tier Expiration Date field from the Loyalty Member Tier object to find members whose tier expiration date is in the past. The batch job reassess and move members whose tier expiration date is in the past, to a tier that they’re eligible for based on their current point balance.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip To automatically select members for tier upgrade when their point balance changes, your admin can turn on Select Members for Tier Assessment Automatically. After the setting is turned on, the Eligible for Tier Assessment checkbox is selected in the member’s Loyalty Program Member record when their qualifying point balance changes. After the loyalty program process assesses a member’s tier, the Eligible for Tier Assessment checkbox is automatically deselected.