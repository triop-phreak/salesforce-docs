---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d02ceae5dc01c376d351500d5a46b745f49d561baa9275b2fcaab14d0a202a37
title: Quote Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_rating_612853.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_rating_612853.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c40678a5743dc9b1e838749fd01b712f0e630ebde1c0a319dfb85f68cde0c65
description: You can rate quotes as many times as you need to during the quoting process. When you rate a quote, optional coverage validation rules and optional coverage relationship rules run, and a price is created and displayed for the coverage.
products:
  - Insurance
release: "264"
---
# Quote Rating

You can rate quotes as many times as you need to during the quoting process. When you rate a quote, optional coverage validation rules and optional coverage relationship rules run, and a price is created and displayed for the coverage.

## Rate Now

When you make a change to a quote by adding, modifying, or removing a coverage, the **Total** premium displays in red, and a **Rate Now** button appears below the **Total** premium.

Click **Rate Now** to see the new total premium.

When you click the **Rate Now** button, prices are calculated and displayed for products and insured items or insured parties.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

When viewing a quote, no price displays on the Quote LWC if the cost of the coverage for an insured item or insured party is zero.

The taxes and fees are calculated and included in the total price and are displayed separately below the **Total**.

## Real-time Price Rerating

When you make changes to an Endorsement (mid-term adjustment) quote, you can see pricing changes in real-time. This lets you see how the changes affect the total price before issuing the updated policy.

To use Real-time Price Rerating, make changes to an existing quote by adding, removing, or changing coverages. When you make a change, the total premium, insured item premium, and affected line item price appear in red.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

When viewing a quote, no price displays on the Quote LWC if the cost of the coverage for an insured item or insured party is zero.

Click the **Rate Now** button.

A message appears above the Total premium that shows you the Net Price Change for Term:

![Real-time Price Rerating net price change message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/realtime_rerating.png)