---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 907428be78cef19508000055ff81e9b6ead19406b23f0558f2d869e4618a1f96
title: Create a Sellable Promotion (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_sellable_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_sellable_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f081658657a685df1bef2da8b1d6578da9bf47e5050e8bdf46782e4075805a25
description: Before creating a promotion, evaluate your customer objectives and targets for the specific time period.
products:
  - Consumer Goods
release: "264"
---
# Create a Sellable Promotion (Enhanced Model)

Before creating a promotion, evaluate your customer objectives and targets for the specific time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in , <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60903e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60903e61 ">To create a sellable promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60903e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note To view Promotion on Consumer Goods Offline Mobile App, you manually run the FlattenAccountHierarchyBatch job and then the AggregatePromotionBatch job. For more information, see [Manual Batch Process](https://help.salesforce.com/s/articleView?id=ind.cg_task_manual_batch_process.htm&release=264.0.0&type=5 "If you can’t wait for a scheduled Apex batch process to run at the scheduled time, you can run the batch process manually.").

1. From App Launcher, find and select **Advanced Promotion**, and then click **New**.
2. Provide the promotion details.
    1. Select the promotion template that you want to use to create a promotion, and when to begin and end the promotion. The promotion templates appear according to their sort value in ascending order, where templates with empty sort value appear first on the list. If two or more templates have the same or empty sort value, based on the Description field, the system sorts them alphabetically.
    2. For Anchor Customer, enter the node where the promotion appears. You can anchor a promotion to a customer or customer set, based on the promotion template.
        
        This option isn’t available for a mega event.
    3. Enter a slogan that describes the promotion.
    4. Save your changes.

- **[Add a Tactic to a Promotion (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_tactic_promotions.htm&release=264.0.0&type=5)**  
    A tactic describes an action or a procedure as a step in the execution of a promotion. Tactics are the lowest level of tasks that are performed for a campaign.
- **[Add Products to a Tactic Manually (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_tactic_products.htm&release=264.0.0&type=5)**  
    The Tactic Products related list displays the list of products that are manually assigned to a tactic.
- **[Add a Reward Group to a Sellable Promotion (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_reward_group_promotions.htm&release=264.0.0&type=5)**  
    The Reward Groups related list displays the list of reward groups associated with a promotion. The rewards to be included in the different reward groups are dependent on the evaluation of operators and threshold value defined using hurdles and promotion expressions.
- **[Add a Hurdle to a Reward Group (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_hurdles_reward_groups.htm&release=264.0.0&type=5)**  
    Hurdles include the parameters that must be evaluated for receiving a reward related to a specific selectable promotion. Hurdles are used in combination with promotion expressions to determine the parameters and evaluation criteria for defining the eligibility criteria of receiving a reward.
- **[Add a Reward to a Reward Group (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_rewards_reward_groups.htm&release=264.0.0&type=5)**  
    You can define rewards for a specific reward group of a selectable promotion.
- **[Add a Product to a Reward (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_products_rewards.htm&release=264.0.0&type=5)**  
    Define promotion reward products for a specific reward of a selectable promotion.
- **[Assign Sales Folders to a Sellable Promotion (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_sales_folder_promotions.htm&release=264.0.0&type=5)**  
    You can assign sales folders to sellable promotions when creating or editing sellable promotions.