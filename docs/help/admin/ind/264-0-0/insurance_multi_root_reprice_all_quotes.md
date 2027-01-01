---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606a6b5d52f6318b635e31ec2ed21b8781f9db31727195b2f6dd9411e2cae378
title: Understand Reprice All in Insurance Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_root_reprice_all_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_reprice_all_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642d57210fe6bf115ec119e296e0cb5c0bb767cae0b68890190219044845d67a
description: Recalculate pricing across all products in an insurance quote to produce accurate quote-level aggregates and pricing results.
products:
  - Insurance
release: "264"
---
# Understand Reprice All in Insurance Quotes

Recalculate pricing across all products in an insurance quote to produce accurate quote-level aggregates and pricing results.

In the standard Quote UI, you configure each product bundle independently using the Configurator. The Update Pricing action recalculates the price based only on the context of that specific product. For single-root quotes, this product-level pricing is sufficient. Multi-root quotes contain multiple independent products that contribute to shared financial totals. When pricing runs only at the product level, the quote lacks the full product context, which results in:

- Incorrect aggregate amounts (premiums and taxes) on the quote record.
- Failure to execute Quote Pricing Procedures that depend on values across multiple products.

Without Reprice All, quote-level aggregate amounts may remain incorrect even when individual products show valid pricing. Reprice All recalculates pricing across the full quote context and computes rolled-up values at the quote level.

## How Reprice All Works

Click the Reprice All button after completing configuration for all products in a multi-root insurance quote. The Reprice All action invokes the Insurance Quote Details (Get, Patch) API which evaluates the entire quote context rather than a single product bundle.

When you click Reprice All, the Insurance Quote Details (Get, Patch) API performs the following actions:

- Executes pricing logic and recalculates pricing for all root products in the quote.
- Updates aggregated quote-level standard premium amounts.
- Updates the quote with accurate roll-up amounts and ensures all cross-product rules are applied.