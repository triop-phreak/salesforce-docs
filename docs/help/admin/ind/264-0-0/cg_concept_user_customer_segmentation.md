---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbee4007365ef953b51119ae5d203dc286b9192d22f8d4521aa6991365f9194b
title: Group Your Customers with Customer Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_customer_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_customer_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 452a38571c67f1a7f600e72e93ceae3f7f3df3695191d2006aaf70ea22d11f71
description: Customer segmentation is the grouping of customers into target groups or customer sets for specific business processes, such as promotions, activities, or penny perfect pricing.
products:
  - Consumer Goods
release: "264"
---
# Group Your Customers with Customer Segmentation

Customer segmentation is the grouping of customers into target groups or customer sets for specific business processes, such as promotions, activities, or penny perfect pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Grouping customers by relevant attributes can save you time and effort because you can plan and perform tasks or activities at the group level instead of repeating them for each customer. For example:

- Create customer sets for a specific product and then plan the tasks or activities for the customer sets.
- Create and assign a promotion to a customer set instead of creating multiple promotions for individual customers.

You can create a customer set with customers from different org unit hierarchies. For example, you can create a customer set for all grocery stores, even if they belong to different accounts. Grouping all grocery stores reduces effort, improves accuracy during planning, and helps reps when the tasks to perform are identical at each store.

Here are some of the tasks that you can perform on customer sets:

- Create activities targeted at your key customers.
- Create visits for customers facing an out-of-stock situation.
- Create visits to check assets only for customers who have assets or have reported an issue.
- Define different sales activities for field sales teams that are responsible for different states.

To create customer sets easily and quickly, admins create segmentation rules with the help of rule templates and rule definitions. When the rules are run, customer sets are automatically created. For more information on customer segmentation rules, see [Customer Segmentation](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_customer_target_group_segmentation.htm&type=5&language=en_US).

If you’re dealing with a small number of customers, you can also create customer sets manually. Create a customer set manually if you know which customers you want to add and the customer list doesn't change often. For example, if your customer set is a list of local stores, which is fairly stable over time.

- **[Create Customer Sets](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_customer_sets.htm&release=264.0.0&type=5)**  
    Make administration easy by grouping customers into customer sets. For example, to associate a promotion to a large number of customers, create a customer set, and then assign the promotions to the set.