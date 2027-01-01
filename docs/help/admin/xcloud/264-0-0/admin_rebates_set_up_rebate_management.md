---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59cf08d7a99ae0a63c69931157ff2f74e287bea2760c1fd4141fdb4f004a959b
title: Set Up Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_set_up_rebate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_set_up_rebate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e3f24446afff9d6766b797896c1f8a2c6bbc019ae7469e97bd97b921ba9a61
description: Set up features for Rebate Management. Enable the required features in Setup. Assign users the necessary permission sets. Set up object access, and configure the required settings for Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Rebate Management

Set up features for Rebate Management. Enable the required features in Setup. Assign users the necessary permission sets. Set up object access, and configure the required settings for Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

- **[Enable Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_enable_rebate_management.htm&release=264.0.0&type=5)**  
    To access Rebate Management objects in your org, you must enable the feature in Setup. When you enable the feature, the predefined templates for Flow builder, Data Processing Engine, and Batch Management are also available for use. Rebate program managers can create programs and calculate payouts.
- **[Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_enable_data_pipelines.htm&release=264.0.0&type=5)**  
    To create and run Data Processing Engine definitions, enable Data Pipelines. With Data Pipelines, you can query and compute data available in your Salesforce org.
- **[Permission Sets for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_assign_permission_sets.htm&release=264.0.0&type=5)**  
    Assign permission sets to users to give them access to objects, fields, and features for Rebate Management and related features. Permission sets extend users’ functional access beyond their user profiles but can’t take access away. You can assign multiple permission sets to a user.
- **[Set Up an Experience Cloud Site for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_partner_community.htm&release=264.0.0&type=5)**  
    Use Experience Cloud to give your partners access to Rebate Management. Create an Experience Cloud site where partners can view the rebate program and payout details and submit their claims and proof-of-sale documents. You can use the predefined Manufacturing Experience Cloud template to create a site for partners. You can also use an existing site in your org, or create a site from scratch and add the Rebate Management objects to your Experience Cloud site.
- **[Populate Transaction Data for Rebate Payout Calculations](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_populate_transaction_data.htm&release=264.0.0&type=5)**  
    When partners purchase your products, the transactions are recorded as claims and invoices. These transactions are used as inputs for rebate payout calculations. Retrieve transaction data of your org from Salesforce objects such as Orders, from partners submitting claims via the Experience Cloud site, and from external systems.
- **[Store Aggregated Transactions in an Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_choose_object_to_populate.htm&release=264.0.0&type=5)**  
    Track payouts effectively by aggregating members’ transaction records for a specific payout period in a single cumulative record. Store this aggregated data either in the default aggregate object, Rebate Member Product Aggregate, or in a custom object. You can aggregate transactions by using an appropriate data processing engine definition.
- **[Refine Rebates and Incentives with Benefit Mappings](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_refine_rebates_and_incentives.htm&release=264.0.0&type=5)**  
    Use benefit mappings to create benefits for a rebate program that vary by additional criteria such as product category, partner territory, member enrollment status, and industry segment. For example, a volume-based rebate type can have benefits in which the rebate amount varies by product category for the same benefit tier.
- **[Approvals for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_approvals.htm&release=264.0.0&type=5)**  
    Use Approval Process to automate the process of approving rebate payout amounts for program members. An approval process automates how records are approved in Salesforce.