---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c8df8c503ddc2f1cf79105205f427369b54809923f6067e0e04e8a22ad4c575
title: Manage Quote and Order Lifecycle Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_sales_transactions_rev_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_sales_transactions_rev_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da4608a4e4a630a8afb8b4d9ad72215980ae9acd3099ae89b0ae2250334ddab
description: Sales representatives use specialized actions to duplicate records, adjust pricing, and apply negotiated terms to streamline the transaction lifecycle. These tools ensure consistency across proposals and help sales reps manage complex customer requirements efficiently while reducing manual entry errors.
products:
  - Revenue Cloud
release: "264"
---
# Manage Quote and Order Lifecycle Actions

Sales representatives use specialized actions to duplicate records, adjust pricing, and apply negotiated terms to streamline the transaction lifecycle. These tools ensure consistency across proposals and help sales reps manage complex customer requirements efficiently while reducing manual entry errors.

The transaction system creates draft records by copying groups and positive-quantity line items from existing transactions. For high-level pricing changes, automated tools apply discounts or total overrides that distribute across all line items based on specified logic. When working with established customers, initiating new transactions from active contracts automatically includes pre-negotiated rates and adjustment schedules. To maintain an effective lifecycle, separate indicators monitor real-time background task progress and verify if a transaction is valid to advance to the next stage.

- **[Clone Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_clone_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Duplicate quotes or orders along with their associated line items and groups to save time and ensure data consistency. Cloning reduces manual entry errors by creating an exact draft replica of a source record while leaving the original unchanged.
- **[Apply Header Adjustments to Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_use.htm&release=264.0.0&type=5)**  
    Provide amount and percent discounts or override the total amount for an entire quote or order. Transaction Management automatically distributes these discounts equally or proportionally among line items based on your selected distribution method. The price waterfall shows the specific discount applied to each line item to ensure pricing transparency.
- **[Generate a Quote or Order from a Contract](https://help.salesforce.com/s/articleView?id=ind.qocal_start_quote_in_contract_to_use_contract_pricing.htm&release=264.0.0&type=5)**  
    Create quotes or orders from an active contract with contract-based pricing to include negotiated contract prices in your new transaction. Sales reps use existing contract-based pricing to ensure financial accuracy for specific customers.
- **[Discover and Configure Products for Transactions](https://help.salesforce.com/s/articleView?id=ind.qocal_discover_and_configure_products.htm&release=264.0.0&type=5)**  
    Browse catalogs, view product lists, configure products, and add items to your quotes or orders.
- **[Add Product Variations in Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_product_variation_use_in_transaction_management.htm&release=264.0.0&type=5)**  
    Sales reps can search for and add specific product variations to a quote or order by using Browse Catalog or Quick Add. After adding a variation, such as color or size, the side panel includes its attributes. Sales reps can switch to a different variation by using the change action.
- **[Differences Between Calculation Status Field and Validation Result Field](https://help.salesforce.com/s/articleView?id=ind.qocal_differences_between_calculation_status_field_and_validation_result_field.htm&release=264.0.0&type=5)**  
    Map the Calculation Status field and Validation Result field to specific tasks within your pricing and orchestration engine to maintain an effective transaction lifecycle and avoid inaccurate business decisions. While both fields track transaction states, each serves a unique purpose based on your business requirements.