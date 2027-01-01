---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b080aaab9dc592002a66eb7386ab5c1776ac53f32a484150121de5879bdb3d1
title: insQuoteInsuredItems Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insquoteinsureditems_lwc_611750.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquoteinsureditems_lwc_611750.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5bd6de45d0d5c0ead7edb2f012a843f12c7276dee57e68a71204c4baa0ed189
description: The insQuoteInsuredItems component, called Vlocity Insurance Quote Insured Items in the Lightning App Builder, shows users all the insured items in a quote.
products:
  - Insurance
release: "264"
---
# insQuoteInsuredItems Lightning Web Component

The insQuoteInsuredItems component, called **Vlocity Insurance Quote Insured Items** in the Lightning App Builder, shows users all the insured items in a quote.

This component works for desktop and is mobile responsive.

Here's what it looks like in the user interface:

![insQuoteInsuredItems LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquoteinsureditems_800.png)

The **insQuoteInsuredItems** LWC displays:

1. An icon for the insured item type
2. The name of the insured item
3. Attributes of the insured item
4. Option to edit the insured item
5. A filter for insured items

## What Users Can Do on this LWC

- See all insured items for a quote
- See details of insured items
- Edit insured item details
- Filter insured items based on product type

## What this LWC Does

- Updates the quote line item when a user changes an attribute value
- Displays messages to re-rate the Quote when an insured item attribute has changed

## Services Called by this LWC

**insQuoteInsuredItems** does not call any services.

## Other LWCs Used by this Component

**insQuoteInsuredItems** uses these LWCs:

- **insUtility**
- **insProductInstance**
- **insRecordEditor**