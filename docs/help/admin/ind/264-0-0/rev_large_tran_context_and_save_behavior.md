---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b79c9e4560133eb3247eb9c912fc8869572760276a0289969e6d72e308998af
title: Context and Save Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_context_and_save_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_context_and_save_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ccbbae1b455991f4bf48fe6b42eb9323608cb9d538945ed6ebc9cee50049b73
description: Revenue Cloud speeds up quoting and ordering for large transactions by reusing a single session context instead of creating new context instances repeatedly. This keeps your data consistent and up-to-date as you edit a transaction.
products:
  - Revenue Cloud
release: "264"
---
# Context and Save Behavior

Revenue Cloud speeds up quoting and ordering for large transactions by reusing a single session context instead of creating new context instances repeatedly. This keeps your data consistent and up-to-date as you edit a transaction.

This feature is enabled automatically for large transactions — there's nothing to turn on.

- Sales reps can edit components in the Sales Transaction Line Editor faster, even with large numbers of line items.
- Data remains uniform and up-to-date across all editing workflows, preventing inconsistencies caused by duplicate context instances. Transaction updates maintain data integrity by operating on copies of the context during processing. If a step fails, the original context remains intact.
- A centralized context for sales transactions eliminates the cost of repeatedly accessing context data for the same quote or order.
- If a user opens a transaction in multiple browser tabs, each tab maintains its own independent session context.
- Accurate Editing: When you update one UI component in the Sales Transaction Line Editor, other relevant components update immediately without a manual refresh.
- New Fields: The following fields have been added to the Sales Transaction Context . These fields don't automatically populate and require extending the Context Definition.

 
| New Field | Maps To |
| --- | --- |
| GroupCurrencyIsoCode\_\_std | QuoteLineItem.CurrencyIsoCode, QuoteLineGroup.CurrencyIsoCode, OrderItem.CurrencyIsoCode, OrderItemGroup.CurrencyIsoCode |
| Discount\_\_std | Quote.Discount, Order.DiscountPercent |
| GrandTotal\_\_std | Quote.GrandTotal, Order.GrandTotalAmount |
| TotalPriceWithTax\_\_std | Quote.TotalPriceWithTax |
| TotalTaxAmount\_\_std | Quote.TotalTaxAmount, Order.TotalTaxAmount |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Context reuse is available only in the quoting and ordering experience using the Sales Transaction Line Editor. Context reuse doesn't apply to amendments, renewals, cancellations, ramp deals, and usage-based products.

- **[Extend the Sales Transaction Context](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_extend_the_sales_transaction_context.htm&release=264.0.0&type=5)**  
    Add custom fields to the Sales Transaction Context so they're available in the Sales Transaction Line Editor.
- **[Context Refresh and Save Rules](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_context_refresh_and_save_rules.htm&release=264.0.0&type=5)**  
    Refresh the page after a stale-context error, after you convert a quote to a large deal, and after you save in Configurator or Browse Catalog.