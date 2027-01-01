---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bffff8206c20af6e09b96ea30130e0d3855c90f3e3a3e024e167e295d99d0c18
title: Account Sharing in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_account_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_account_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8254f675e2d58e89da4f98654ca4af7de8fded8e45a70920027b4b261d92dcf1
description: Use account sharing rules to give users access to supporting accounts, such as wholesalers, delivery recipients, and trade org hierarchies that are specific to one or more sales orgs and user grouping.
products:
  - Consumer Goods
release: "264"
---
# Account Sharing in Retail Execution (Enhanced Model)

Use account sharing rules to give users access to supporting accounts, such as wholesalers, delivery recipients, and trade org hierarchies that are specific to one or more sales orgs and user grouping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

An account can be a wholesaler, payer, payee, delivery recipient, or bill-to with other accounts within the same sales org. Such relationships for an account are identified using these objects:

- Customer Relationship (cgcloud\_\_Account\_Relationship\_\_c)
- Trade Org Hierarchy (cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c)

Users can view the trade org hierarchies and customer relationships in the related list of an account.

In general, a user can access the accounts of account teams that the user is a part of. To group and access supporting accounts based on roles or user groups, install the account sharing add-on and make the supporting accounts visible to the user by creating account sharing rules.

During the installation of the account sharing add-on, a field to support account sharing is created.

The Sharing\_Criterion\_\_c field created on the Account object identifies the supporting accounts. If the Sharing\_Criterion\_\_c field is empty, the account isn’t playing a special account role, such as Wholesaler or Payer. If the Sharing\_Criterion\_\_c field has a sales org value, then the account is a supporting account with a specific account role within the sales org.

The AccountSharingCriterionBatch batch process autofills the new fields based on the defined sharing rule. It indicates the sales org whose accounts can be accessed. When a new relationship is established, the Sharing Criterion field is updated automatically. When an existing relationship is removed, the subsequent batch run unflags the Sharing Criterion field. Run a batch weekly to keep the database clean.

- **[Install the Account Sharing Add-On (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_download_and_install_cgcloudaddon.htm&release=264.0.0&type=5)**  
    Download and install the CGCloudAddOns file from the add-on repository.
- **[Manage Account Sharing Add-On Field Permissions (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_manage_field_permissions.htm&release=264.0.0&type=5)**  
    Update the field permissions on the Accounts object.
- **[User Grouping for Account Sharing Rules (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_usergrouping_account_sharing.htm&release=264.0.0&type=5)**  
    Define account sharing rules for a set of users, such as public groups, or users based on the role, such as directors or sales reps.
- **[Run the Account Sharing Batch Script (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_running_batch_script.htm&release=264.0.0&type=5)**  
    Run the account-sharing batch script manually to update the Sharing Criterion field values in the database.
- **[Create Account Sharing Rules (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_account_sharing_rules.htm&release=264.0.0&type=5)**  
    Create account sharing rules based on user groups to override an account’s org-wide sharing settings. With account sharing, users can access supporting accounts within the same or a different sales org.
- **[Schedule the Account Sharing Batch Process (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_schedule_apex_for_account_sharing_batchprocess.htm&release=264.0.0&type=5)**  
    Schedule an Apex class to run the account sharing batch process and make the supporting accounts—Wholesaler, Distributor, or Payer—visible to users.