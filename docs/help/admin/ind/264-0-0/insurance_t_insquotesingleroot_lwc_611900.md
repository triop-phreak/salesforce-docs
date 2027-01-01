---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b4edcd66d390ead87b99a4c94a35b3994f9668f5996c79fa63dfa60af91a7ee
title: insQuoteSingleRoot Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insquotesingleroot_lwc_611900.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquotesingleroot_lwc_611900.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b153b1ba1e8187fa8419f6643c9707e97ee7e71e681430e44445c6bc8022282
description: This component acts as a container for a root product and its child items.
products:
  - Insurance
release: "264"
---
# insQuoteSingleRoot Lightning Web Component

This component acts as a container for a root product and its child items.

This component contains additional components that let users add and modify insured parties, add and move coverages, change attribute values, and rate quotes.

This component works for desktop and is mobile responsive.

Here's what it looks like in the user interface:

![insQuote LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insquotefilled_800.png)

The **insQuoteSingleRoot** LWC displays:

1. Icons for the product
2. Product name
3. Total premium
4. Icon for the insured item
5. Insured item name
6. Insured item attributes
7. Insured item deductible
8. Insured item coverages

The UI also displays **Rate** if the quote is modified.

## What Users Can Do on this LWC

With insQuoteSingleRoot, users can:

- Remove product
- Remove insured items
- Edit insured item attributes
- Modify coverages
- Rate the product

## What this LWC Does

**insQuoteSingleRoot** LWC is a child item of **insQuote** and serves as a container for a single root product. It contains the method and styles for the quote.

## Services Called by this LWC

**insQuoteSingleRoot** calls the following services:

- **InsProductService:getInsuredItems**
- **InsProductService:getInsuredItemSpec**
- **InsQuoteService:getLineDetails**
- **InsQuoteService: addInsuredItem**
- **InsQuoteService:updateChildLine**
- **InsQuoteService:priceRootItem**

## Other LWCs Used by this Component

**insQuoteSingleRoot** includes the following LWCs inside it:

- **pubsub**
- **insCreateVersion**
- **insVersionHistory**
- **insProductInstance**
- **insRecordEditor**