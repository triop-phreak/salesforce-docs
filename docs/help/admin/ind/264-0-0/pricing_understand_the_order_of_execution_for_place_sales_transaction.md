---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75bede771b6a4e7dc625097945c72c9cf00c73977f6d05fbfbef77440837902
title: Understand the Order of Execution for Place Sales Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_the_order_of_execution_for_place_sales_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_the_order_of_execution_for_place_sales_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e45c81113c057882e9513f45efe0a323ac00c5e41647c63e02206a716a26ae5
description: When you create or update a quote or order using the Place Sales Transaction API, Revenue Cloud processes the request through a defined order of execution. This order describes how configuration, pricing, Apex hooks, and automation run during transaction processing. Understanding this order helps you determine where pricing logic runs and how context data is processed when using Place Sales Transaction.
products:
  - Revenue Cloud
release: "264"
---
# Understand the Order of Execution for Place Sales Transaction

When you create or update a quote or order using the Place Sales Transaction API, Revenue Cloud processes the request through a defined order of execution. This order describes how configuration, pricing, Apex hooks, and automation run during transaction processing. Understanding this order helps you determine where pricing logic runs and how context data is processed when using Place Sales Transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

When Place Sales Transaction processes a request, Revenue Cloud performs these steps in sequence.

1. Saves the sales transaction header.
    1. Executes triggers associated with the transaction header.
    2. Synchronizes supported context data back into the transaction context when context data is included in the request payload.
2. Hydrates the transaction with data required for configuration and pricing.
3. Applies applicable configuration logic to the transaction.
4. Resolves Amend, Renew, and Cancel (ARC) data required for the transaction.
5. Validates the transaction using ARC validation rules.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important ARC validation runs before the pre-pricing Apex hook. If you use Apex hooks to modify fields such as Start Date or Quantity, those changes bypass ARC validation and can produce unexpected results. To ensure proper validation, update fields like Date and Quantity in the request payload before calling Place Sales Transaction.
6. Performs pricing.
    1. Runs the pre-pricing Apex hook, if defined.
    2. Runs pricing logic.
    3. Runs the post-pricing Apex hook, if defined.
7. Persists data from the transaction context.
    1. Executes triggers for affected records.
    2. Synchronizes supported context data back into the response when context data is included in the request payload.
8. Executes record-triggered flows and other custom logic based on the persisted data.