---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94bbd2ddaa3929e62514576106c11faee5acc12c2764f5a413d237cc536ac43b
title: Considerations for Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_considerations_for_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_considerations_for_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ab531053516fc4feeaf560ec7885e87ab8fefea036890eef92c3586423c500c
description: Create sales transactions with up to 15,000 lines to accommodate large quantities of products. Use this reference to understand feature support, pricing behavior, and limitations for large transactions.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Large Transactions

Create sales transactions with up to 15,000 lines to accommodate large quantities of products. Use this reference to understand feature support, pricing behavior, and limitations for large transactions.

- **[Feature Support for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_feature_support_for_large_transactions.htm&release=264.0.0&type=5)**  
    This table outlines the features and operations for standard and large transactions. However, large transactions aren't supported for partner and community users.
- **[Custom Field Behavior on Large Transaction](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_custom_fields_on_large_transactions.htm&release=264.0.0&type=5)**  
    Custom fields behave differently on large transaction quotes than on standard quotes. The following are important considerations when migrating custom fields to large transactions.
- **[Clone Behavior for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_clone_behavior.htm&release=264.0.0&type=5)**  
    When you clone a large quote or order, a context-based cloning process is used. Keep these limits and behaviors in mind when you work with cloning large quotes or orders.
- **[Pricing Behavior for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_pricing_behavior_for_large_transactions.htm&release=264.0.0&type=5)**  
    Use procedure plans, delta pricing, contract pricing, and cumulative pricing on Large Transactions, including which capabilities apply and which limitations to plan for.
- **[Context and Save Behavior](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_context_and_save_behavior.htm&release=264.0.0&type=5)**  
    Revenue Cloud speeds up quoting and ordering for large transactions by reusing a single session context instead of creating new context instances repeatedly. This keeps your data consistent and up-to-date as you edit a transaction.
- **[Group Line Items with Batch Identifiers](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_group_line_items_with_batch_identifiers.htm&release=264.0.0&type=5)**  
    For transactions with up to 15,000 line items, you can group line items that belong to the same bundle or have associated relationship records using a Batch Identifier field.
- **[Product Catalog Management Limitations](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_product_catalog_management_limitations.htm&release=264.0.0&type=5)**  
    Large transaction processing doesn't support these Product Catalog Management features and configurations.
- **[Product Configurator Limits](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_product_configurator_limits.htm&release=264.0.0&type=5)**  
    When you configure products in a large transaction, Product Configurator processes the transaction's line items and attributes together. Keep these limits in mind when you work with large transactions.