---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fd9d9bd5eb55ee893374722225b08152bd0f6f627052af96e37aa3a9c97fbf9
title: Distribute Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_distribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d00e04fba88d8bcf2c59cd365e04689579f044132157d570008fea1acab38e43
description: You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.
products:
  - Manufacturing
release: "264"
---
# Distribute Account Manager Targets

You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85987e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85987e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85987e66 ">Read, Edit permissions on Account Manager Target</td>

          </tr>
        </tbody>
      </table>

## Distribute Account Manager Targets by Account and Product

Distribute your account manager targets and target assignments by account and product. You can distribute each target assignment for specific accounts and products.

1. On an account manager target’s record, go to the Assignments tab.
2. In the Distribute By column of the Team Assignments section, click **Account and Product** in a team member’s assignment row.
    
    You can also distribute a target by navigating to the Account Manager Target Distribution related list in the target’s record page, and then clicking **View Distribution**.
    
    ![View target distribution for a member](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_view_distribution.png)
3. Distribute the assignment by account.
    1. In the Account tab of the Distribute target assignment window, click **Add Row**.
    2. Search and select the account that you want to distribute this target assignment by.
    3. Specify either the target percentage or target currency value. The target percentage is the percentage of the target assignment value.
        
        ![Distribute targets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_distribute_targets.png)
        
        When you specify the target percentage or the target currency value, the other field is populated automatically. For example, let’s assume that the target assignment value is 1000. You assign 10 percent of this assignment to a particular account. The Target Currency Value field of this account’s distribution is automatically populated as 100. Similarly, if you enter the target currency value as 100, the Target Percentage field of this account’s distribution is automatically populated as 10.
4. Distribute the assignment by product.
    
    1. Go to the Product tab of the Distribute target assignment window.
    2. Click **Add Row**.
    3. Search and select the product that you want to distribute this target assignment with.
    4. If needed, replace the default price book with another price book.
        
        Your Salesforce admin defines the default price book for distributing targets by product.
    5. Enter the list price for the product.
        
        If the product is in the selected price book, the list price of the product is populated automatically.
    6. Specify either the target percentage or target currency value. The target percentage is the percentage of the target assignment value.
        
        When you specify the target percentage or the target currency value, the other field is populated automatically. For example, let’s assume that the target assignment value is 1000. You assign 10 percent of this assignment to a particular product. The Target Currency Value field of this product’s distribution is automatically populated as 100. Similarly, if you enter the target currency value as 100, the Target Percentage field of this product’s distribution is automatically populated as 10.
    
    ![Distribute targets by product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_distribute_targets_by_product.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If an account manager target is of non-currency measure type, the Target Currency Value in product distribution rows is a number and not a currency value.
5. Save your work.

You must propagate your changes to your assignments to ensure they’re reflected accurately.

You can further distribute a target assignment for a product or an account by time period.

## Distribute Account Manager Targets by Time Period

Distribute an account manager’s target value by time period. You can either distribute the overall target assignment in different periods or distribute a target assignment for a product or an account in different time periods. Your Salesforce admin sets the frequency of the time periods by which you can distribute account manager targets.

1. Distribute an overall account manager target assignment by time period.
    1. On an account manager target’s record, go to the Assignments tab.
    2. In the Distribute By column of your team assignments, click **Period** for a team member’s assignment.
    3. Change the target values as needed.
        
        ![Distribute targets by period](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_distribute_targets_by_period.png)
    4. Save your changes.
2. Distribute the account and product distribution of target assignments by time period.
    
    1. Go to the Assignments tab in the record of an account manager target that has assignments distributed by account and product.
    2. In the Distribute By column of the Team Assignments section, click **Account and Product** in a team member’s assignment row.
        
        The target values already distributed for accounts and products are displayed.
    3. Click **Distribute by Period** in an account distribution or product distribution row.
        
        ![Distribute targets by period](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_distribute_by_period.png)
        
        The target currency value of an account or product distribution is distributed equally across all the time periods.
    4. Change the target values as needed.
    5. Save your changes.
    
    You receive an in-app notification after the assignment value is distributed.

You must propagate your changes to your assignments.

#### See Also

- [Choose the Frequency for Distributing Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_distribution_frequency.htm&release=264.0.0&type=5 "Select the frequency of the periods by which the account manager targets are distributed when an account manager distributes targets by period. The value of a target is automatically divided among all the periods with the selected frequency equally. Account managers can update the distributed target values in different periods.")
- [Specify the Default Price Book for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_price_book.htm&release=264.0.0&type=5 "Specify the default price book for the account manager targets that are distributed by product. The selected price book is populated by default in all the target distributions when account managers distribute a target by product. By selecting a default price book, account managers don’t need to manually select a price book for each target distribution. Account managers can replace the default price book with another one in a target distribution.")
- [Propagate Account Manager Target Changes to Assignments](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_propagate_changes_to_assignments.htm&release=264.0.0&type=5 "When you change the value of an account manager target, the assignment values aren’t automatically updated to reflect these changes. You must propagate the target values manually.")