---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af323fb0bea4f14fcb29a3b75bcc6a87c9341ab2875a5f3f8147d452e0017acd
title: Manage Rebates and Incentives Within Sales Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_cpq_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_cpq_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b980750decac03b24b7124f663f33b5d1c18853ecab52e4b0083bf13d77d801
description: Craft better deals and make the right incentive decisions within your existing sales and Configure, Price, Quote (CPQ) processes. Account managers, sales teams, dealers, distributors, and rebate managers can better visualize an account’s rebate attainment, view projected rebate amounts on transactions, make informed decisions, and better negotiate deals. They can view rebates an account is earning from in the context of a sales transaction, or select eligible rebate types and add them to the transaction. All applicable incentives are visible in the context of the transaction be it a Quote, Opportunity, Order, Sales Agreement, Contract, or any other transaction.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Rebates and Incentives Within Sales Processes

Craft better deals and make the right incentive decisions within your existing sales and Configure, Price, Quote (CPQ) processes. Account managers, sales teams, dealers, distributors, and rebate managers can better visualize an account’s rebate attainment, view projected rebate amounts on transactions, make informed decisions, and better negotiate deals. They can view rebates an account is earning from in the context of a sales transaction, or select eligible rebate types and add them to the transaction. All applicable incentives are visible in the context of the transaction be it a Quote, Opportunity, Order, Sales Agreement, Contract, or any other transaction.

- **[Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5)**  
    Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.
- **[Supported Objects for the Program Rebate Types Panel](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_supported_object_for_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5)**  
    Use the Program Rebate Types panel to integrate incentive data into your standard sales and Configure, Price, and Quote (CPQ) processes. The panel provides visibility into eligible rebates, projected amounts, and benefit tier progress.
- **[Map Fields for Eligible and Applied Rebate Types](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_map_fields_between_transaction_journal_and_target.htm&release=264.0.0&type=5)**  
    To view eligible and applied rebate types on a record, you must map the fields of your target object with fields in the Transaction Journal using the ObjectHierarchyRelationship metadata API. If these mappings are not defined, the Eligible tab shows all integratable rebate types regardless of criteria, and the Applied tab remains empty.
- **[Create a Screen Flow to Add Rebate Types to a Sales Agreement](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_design_screen_flow_to_add_rebate_types.htm&release=264.0.0&type=5)**  
    Design a screen flow to automate the business process of adding eligible rebate types to a target record, such as a Sales Agreement. Account managers can select multiple rebate types from the Eligible tab of the Program Rebate Types panel and confirm the selections by adding the associated account to a rebate program. Using a flow ensures that reference records are created systematically, linking the transaction to the correct incentives.
- **[View and Apply Eligible Rebate Types](https://help.salesforce.com/s/articleView?id=xcloud.user_add_rebate_types.htm&release=264.0.0&type=5)**  
    Account managers can use the Program Rebate Types panel to identify potential incentives and add them to a transaction using the automated screen flow.
- **[Modify Rebate Types in the Context of a Record](https://help.salesforce.com/s/articleView?id=xcloud.user_modify_rebate_benefits.htm&release=264.0.0&type=5)**  
    Use the related list or the Program Rebate Types tab to fine-tune incentives during negotiations.
- **[View the Rebates and Incentives Attainment Snapshot on Accounts](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_applied_rebate_types_account.htm&release=264.0.0&type=5)**  
    Equip account managers and channel partners with rebate insights to maximize earnings and create mutually beneficial deals. The Program Rebate Types panel on an account displays progress against enrolled programs based on the current date.