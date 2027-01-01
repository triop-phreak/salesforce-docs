---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a92369a1fa918d70b0ecf06a536cb1cf9e58906409687540687c84cab88ca12
title: "Example: Use Apex Hooks to Extend Pricing Logic"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_example_use_apex_hooks_in_a_product_discovery_procedure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_example_use_apex_hooks_in_a_product_discovery_procedure_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff631b0a6c3bac74395ceb907ece1fab34988ad5a1f30f91e9b8504231c82475
description: See how Apex hooks interact with Pricing sections when configured as pre- or post-hooks in a Product Discovery procedure plan.
products:
  - Revenue Cloud
release: "264"
---
# Example: Use Apex Hooks to Extend Pricing Logic

See how Apex hooks interact with Pricing sections when configured as pre- or post-hooks in a Product Discovery procedure plan.

## Example Setup

This setup shows how external and internal prices interact. The procedure plan includes:

- An Apex section that returns an external price (for example, `$1234`)
- A Pricing section that applies internal pricing logic (for example, `PSM = One Time → $199`, `PSM = Null → $149`)

The placement of the Apex section determines whether its price takes effect or is overridden.

## Pre-Hook Example: Internal Pricing as the Final Authority

Use this configuration when you want to fetch external prices but still rely on internal pricing as the final authority.

**Procedure Plan**

- Section 1 – Apex (`PricingApex`)
- Section 2 – Pricing (`PricingProcedure`)

**How it works**

- The Apex hook fetches an external price of `$1234` for the null PSM.
- The Pricing procedure then calculates `$149` and overwrites the null PSM price.

**Returned Prices**

- PSM = One Time → `$199`
- PSM = Null → `$149`

## Post-Hook Example: Override Internal Pricing with External Logic

Use this configuration when you want external prices to override the results of internal pricing logic.

**Procedure Plan**

- Section 1 – Pricing (`PricingProcedure`)
- Section 2 – Apex (`PricingApex`)

**How it works**

- The Pricing procedure calculates `$199` and `$149`.
- The Apex hook then updates the null PSM price to `$1234`.

**Returned Prices**

- PSM = One Time → `$199`
- PSM = Null → `$1234`