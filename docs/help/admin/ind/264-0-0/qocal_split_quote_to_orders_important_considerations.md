---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a526dfa12cdba27c9e5cbd84e2d25a9ee03e1180c536cc89551346cc28e59b
title: Considerations for Creating Multiple Orders from a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_split_quote_to_orders_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_split_quote_to_orders_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735381968801cf0a11fe3421d78c1296d7a84e8e9a279d8f43e2f16a7f616c1e
description: Familiarize yourself with these limitations and functional behaviors that use the Advanced Order Creation From Quote feature to create multiple orders from a single quote. This information helps you determine when to use the API versus the user interface and how the system handles pricing and bundled products during the split process.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Creating Multiple Orders from a Quote

Familiarize yourself with these limitations and functional behaviors that use the Advanced Order Creation From Quote feature to create multiple orders from a single quote. This information helps you determine when to use the API versus the user interface and how the system handles pricing and bundled products during the split process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Order Creation Limits and Requirements

Review these technical constraints and data handling rules before splitting quotes.

- The Sales Transaction Line Editor experience excludes support for partial order creation, also known as ordering part of a quote.
- The API alone supports the manual selection of specific line items that constitute a subset of a quote for a new order.
- The Advanced Quote to Order API creates a partial order with a subset of lines and returns later to create more orders from that same quote.
- Asset transfer source and destination quotes require the Create Single Order option.
- The Transaction Management system prices and configures each created order independently.
- New orders exclude cross-order pricing and tax calculations.
- You can’t split bundled product components or line items that have pricing dependencies.
- Splitting a quote with existing header level adjustments carries over the same pricing adjustments to the resulting orders created, but they aren’t re-applied to the orders. It’s best practice to not reprice orders when they’re created from a quote, so all pricing remains the same as the pricing from the original quote. Any further pricing operation causes those adjustments to be re-applied, which can result in over-discounted pricing.
- You can’t split ramp groups.
- Nested groups in quotes split into multiple orders.
- A single quote supports a maximum split of 200 orders through the API.
- When you use the Create Orders from Quote action in a flow, such as the standard Create Orders From Quote screen flow, a quote supports a maximum split of 100 orders.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note This limit can vary based on your specific implementation and customizations.

## API Processing Behavior

The Create Orders From Quote API handles order headers and line items that use different processing methods.

  
| Order Type | Header Creation | Line Item Creation |
| --- | --- | --- |
| Multiple Orders | Synchronous | Asynchronous |
| Single Order | Synchronous | Synchronous |