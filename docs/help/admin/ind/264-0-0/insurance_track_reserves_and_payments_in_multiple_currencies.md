---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c2433a49a26d985707020ad16a73362b900616fcde3c8ceaf7b3eee9377c23c
title: Track Reserves and Payments in Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_track_reserves_and_payments_in_multiple_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_track_reserves_and_payments_in_multiple_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df350b658a96d934f4b36a9d8ad02b43fe6a33177ed6132121eb9df9e91766a1
description: Claims adjusters can now specify currency denomination when they set reserves, enter new losses and expenses, and make payments. The system can then apply the appropriate exchange rates on payment dates.
products:
  - Insurance
release: "264"
---
# Track Reserves and Payments in Multiple Currencies

Claims adjusters can now specify currency denomination when they set reserves, enter new losses and expenses, and make payments. The system can then apply the appropriate exchange rates on payment dates.

**Where:** Claim Financials user interface in orgs with multiple currencies and advanced currency management enabled in Spring '22 and later releases.

**Why:** If a loss occurs across international borders, the claim payment currency can differ from the reserve currency, claim currency, or policy term currency. Ideally, claims adjusters can select the financial currency of a payment or reserve while they work in claim financials. Then the corresponding system can apply currency conversions before it tracks or shows amounts at either the claim or policy level. This workflow gives claims adjusters the flexibility to manage claim payments in the currency of the payees. It also provides more meaningful data to adjusters while they monitor reserves, payments, and the consumption of limits and deductibles.

**How:** Enable multiple currencies.

## See Also

[Claim Coverages and Claim Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverages_and_claim_financials_620494.htm&release=264.0.0&type=5 "Claims adjusters have quick access to tools that take a claim through processing to its resolution.")