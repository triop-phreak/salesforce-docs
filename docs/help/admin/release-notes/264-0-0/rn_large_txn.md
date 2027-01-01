---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a30deb2a874be5913d56095f6662ec2bd92f17745c1f440d26145f3c77b0c19
title: Large Transactions and Quote Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_large_txn.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cac905ec8407e8825238b5f15a756bfe9ecc7ccda54f9cec7f22e02e745bd4a
description: Process quotes and orders with up to 15,000 line items without timeouts or performance bottlenecks. Asynchronous processing keeps sales reps and billing teams working while calculations, synchronization, and document generation run in the background. Configure products, apply pricing rules, and generate documents for complex transactions with thousands of lines, nested bundles, and multilevel grouping.
products:
  - Cross Cloud
release: "264"
---
# Large Transactions and Quote Processing

Process quotes and orders with up to 15,000 line items without timeouts or performance bottlenecks. Asynchronous processing keeps sales reps and billing teams working while calculations, synchronization, and document generation run in the background. Configure products, apply pricing rules, and generate documents for complex transactions with thousands of lines, nested bundles, and multilevel grouping.

- **[Sync Large Quotes to Opportunities Without Interruption](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_sync_large_quotes_to_opportunities.htm&release=264.0.0&type=5)**  
    Sync quotes with up to 15,000 line items to opportunities asynchronously to prevent timeouts and maintain performance. Background processing keeps sales reps working without interruption. Enable this capability in Revenue Settings for both standard and large quotes.
- **[Recover Faster from Quote and Order Calculation Errors](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_recover_faster_from_quote_and_order_calculation_errors.htm&release=264.0.0&type=5)**  
    Process large quotes and orders faster with improved batching algorithms and support for nested line items. Use a REST API to manually change stuck calculation states to Failed so that your teams can quickly retry transactions.
- **[Speed Up Large Quote Operations with Automatic Context Reuse](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_speed_up_large_quote_operations_with_automatic_context_reuse.htm&release=264.0.0&type=5)**  
    Edit large quotes and orders more efficiently with a single session context for each transaction. Reusing the context eliminates repeated context creation and keeps your data consistent and up to date as you make changes. Context reuse is enabled automatically for large transactions, so no setup is required.
- **[Generate Documents for Quotes with 15,000 Line Items](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_generate_documents_for_quotes_with_15_000.htm&release=264.0.0&type=5)**  
    Create PDFs that accurately capture complex product hierarchies in large quotes. CLM Document Generation supports quotes with up to 15,000 line items, 1,000 bundles, and 5 levels of nested grouping.
- **[Transform Context Data in Large Transactions](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_transform_context_data_in_large_transactions.htm&release=264.0.0&type=5)**  
    Apply Data Processing Engine (DPE) transforms to context data in large transactions, so you can shape and localize high-volume data before it's merged into documents. Transformation definitions run against Revenue Cloud transactions, such as quotes and orders with thousands of line items. Previously, DPE-based transforms in the Context Service were available only for standard transactions.
- **[Apply Configuration Rules Across 15,000 Line Items](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_apply_configuration_rules.htm&release=264.0.0&type=5)**  
    Apply rules and constraints across quotes or orders with up to 15,000 line items. Run configurations accurately and efficiently for all products and bundles in the quote or order. Automate and validate demanding configurations at scale, so your sales reps can build large quotes and orders without reaching scale limits.
- **[Clone Large Quotes and Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_clone_quotes_orders.htm&release=264.0.0&type=5)**  
    Sales reps no longer run into a line-item ceiling when cloning their biggest quotes and orders. The Clone API processes these large-scale clones asynchronously, returning a context ID and an async operation tracker ID so you can follow progress. When a clone finishes, reps see a completion alert, and any failures show a specific, actionable error message instead of a generic one.
- **[Price Quotes and Orders with Up to 15,000 Lines](https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_price_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Price quotes and orders with up to 15,000 lines, an increase from the previous 1,000-line limit. Your teams can process larger deals without splitting them into multiple transactions. Configure separate pricing procedures when large and standard transactions require different pricing capabilities.