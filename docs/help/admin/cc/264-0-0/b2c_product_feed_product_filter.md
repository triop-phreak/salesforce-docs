---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecc58ad5dacd08457ca19fff5b30df47ef92c85d1bdb4c1f31abfcdf9358135c
title: Product Filter Rules for the Product Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_feed_product_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_product_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4950c45245c07c731e97cb84db00648b9f398b7b0873767ce276274413e1d3a
description: Product filter rules control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google. A product is included only when it matches an include rule and doesn't match an exclude rule.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Filter Rules for the Product Feed

Product filter rules control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google. A product is included only when it matches an include rule and doesn't match an exclude rule.

Use product filter rules to precisely control which products appear in your product feed. Configure rules from the OpenAI or Google integration page in Business Manager to reflect how your catalog is organized—using standard product flags, custom attributes, brands, categories, prices, or inventory levels.

## Default Behavior

By default, the rule builder includes two preloaded conditions in a single include rule:

- Online = `true`
- Searchable = `true`

These conditions match the original feed eligibility behavior: only products that are online and searchable appear in the feed. Keep, modify, or remove these defaults to fit your catalog. For example, if you manage catalog visibility through custom attributes rather than the standard flags, replace the defaults with rules that reflect how your catalog actually works.

Each site maintains its own independent filter configuration.

## How Include and Exclude Rules Work

Each click of **Add Include Rule** or **Add Exclude Rule** creates one rule. Each row is one condition: a filter, an operator, and a value.

A product is included when it matches at least one include rule and no exclude rule. An exclude match removes the product even when an include rule also matches.

Rows on the same rule use AND. The product matches that rule only when every row is true. Add another row when the product must meet each condition, such as a brand and a minimum price.

Separate rules of the same type use OR. Add one rule for each alternative, such as each category. Several category rows on one rule match only a product assigned to every listed category. When no product is in all of them, that include rule matches nothing, and the feed can contain no products.

When one row has more than one value, the operator on that row decides the comparison. Extra values on one row don't create a new rule.

For step-by-step instructions, see [Configure Product Filter Rules for the Product Feed](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_configure_product_filter.htm&release=264.0.0&type=5 "Add include and exclude rules in the Product Filter rule builder to control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google.").

## Filter Types

The rule builder supports the following filter types:

  
| Filter | Matches Products By | Example |
| --- | --- | --- |
| **Product ID** | Specific product IDs | `mens-shirt-001`, `mens-shirt-002` |
| **Brand** | Brand attribute value | Nike, Adidas |
| **Category** | Category assignment, optionally including subcategories | `mens-clothing` |
| **Price** | Current price (supports ranges and comparisons) | Price ≥ 50.00 |
| **Inventory (ATS)** | Available-to-sell quantity | ATS ≥ 10 |
| **Online** | Whether the product is set to online | `true` or `false` |
| **Searchable** | Whether the product is set to searchable | `true` or `false` |
| **Custom attribute** | Any site-defined product attribute | `c_groupName` = Men's Products |

## Common Scenarios

Use the following configurations as a starting point for common goals:

 
| Goal | Configuration |
| --- | --- |
| Sync only a specific category | Include rule: Category filter |
| Sync products from any of several categories | One include rule per category |
| Exclude products from any of several categories | One exclude rule per category |
| Exclude clearance items | Exclude rule: Custom attribute `c_onSale` = `true` |
| Restrict to specific brands | Include rule: Brand filter listing allowed brands |
| Sync a custom product group | Include rule: Custom attribute `c_groupName` = your group name |

## Filter Rules and Channel Visibility

Product filter rules control which products are _included_ in the feed. A separate set of fields controls how the products that pass the filter rules appear in each channel. The two layers work together:

- Filter rules act as the first gate: products that don't match the include rules (or that match an exclude rule) never appear in the feed.
- Channel visibility fields act as the second gate: among products that pass the filter rules, these fields determine how each product surfaces in the channel.

**OpenAI feed**: The is\_eligible\_search field controls whether products that pass the filter rules are discoverable in ChatGPT search. Most often, map is\_eligible\_search to a constant `true` so that all products that pass the filter rules are discoverable in search. For finer-grained control, map is\_eligible\_search to a custom product attribute (for example, `c_chatGPT_eligible`) to toggle search visibility at the individual product level.

**Google feed**: The included\_destination, excluded\_destination, and pause fields control where products that pass the filter rules appear in Google, such as Shopping ads versus free listings.

To configure these field mappings, see [Map Product Fields for OpenAI](https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to OpenAI feed fields using the field mapping interface.") or [Map Product Fields for Google](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to Google feed fields using the field mapping interface.").

## Master Products, Variation Groups, and Product Sets

The feed automatically excludes master products, variation groups, and product sets, exporting only individual variant products (SKUs) and standalone products. Variants inherit attribute data from their variation group or master product, so including masters, variation groups, or product sets in the feed produces non-sellable entries that the channel might reject or deprioritize.

If you currently have a large feed, you might see a reduction in total product count after the next daily sync. This reduction is intentional.