---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52b3c02190558919a13f1edca9de4fd7761ebc1c8ce696a148aa375ede182e56
title: Set Up Quote and Order Features in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_quote_and_order_features_in_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_quote_and_order_features_in_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e77494f80d70b1bd9381cf8130bab8d9407787374bfff49429821a7cae9b45f
description: Set up features that provide your sales reps, partners, and customers with the capabilities required to efficiently manage quotes and orders.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Quote and Order Features in Revenue Cloud

Set up features that provide your sales reps, partners, and customers with the capabilities required to efficiently manage quotes and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- **[Add and Customize the Transaction Line Editor or Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&release=264.0.0&type=5)**  
    To help sales reps to view and manage quote and order line items efficiently, add the Transaction Line Editor or Sales Transaction Line Editor (STLE) to the page layout and customize the fields that the editor shows. We strongly recommend using STLE because its streamlined, single-grid layout improves performance at scale and provides access to the latest capabilities in Transaction Management. The Transaction Line Editor remains available, but it’s no longer being enhanced.
- **[Set Up the Transaction Processing Type for Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&release=264.0.0&type=5)**  
    Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).
- **[Set Up Delta Pricing](https://help.salesforce.com/s/articleView?id=ind.qocal_use_delta_pricing_for_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Improve large transaction performance by enabling Delta Pricing to recalculate only modified quote or order lines and their dependencies.
- **[Invoke the Place Sales Transaction API in a Flow](https://help.salesforce.com/s/articleView?id=ind.qocal_invoke_place_sales_transaction_in_a_flow.htm&release=264.0.0&type=5)**  
    Invoke the Place Sales Transaction (PST) API to create, update, and delete quotes and orders and price their related products and services. Before you can invoke the action, create and set the values of an Apex-defined variable to use as the graph input for the action. You can use the other inputs to configure how Salesforce prices and validates the quote or order. The action returns the ID of the sales transaction as well as status information.
- **[Reprice All for Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_reprice_all_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Refresh and validate prices across an entire transaction by recalculating all quote or order lines.
- **[Secure Data Access for Pricing with Elevated Permissions](https://help.salesforce.com/s/articleView?id=ind.qocal_elevated_data_access_for_pricing.htm&release=264.0.0&type=5)**  
    Protect sensitive data from unauthorized access and have business continuity during sales transaction pricing. This feature helps sales users to price quotes and orders without needing field-level security (FLS) to query, view, or modify the underlying sensitive fields.