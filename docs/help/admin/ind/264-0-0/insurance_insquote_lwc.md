---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6aafc25a9025b60d1cad1996ec30a45c4f07ce624fc9672c393e3d1d1cd7d2
title: insQuote Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquote_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquote_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70cb395be9a6399eda65e32289ea9a6dc066f67d5e4b26ffba21c702db83d6dd
description: Use this component to display a quote. Calling other Lighting web components, insQuote, called Vlocity Insurance Quote in the Lightning App Builder, displays root products, coverages, insured items, insured parties, and attributes.
products:
  - Insurance
release: "264"
---
# insQuote Lightning Web Component

Use this component to display a quote. Calling other Lighting web components, insQuote, called **Vlocity Insurance Quote** in the Lightning App Builder, displays root products, coverages, insured items, insured parties, and attributes.

This component contains additional components that let users add and modify insured items, add and modify insured parties, add and remove coverages, change attribute values, and reprice the quote based on changes made.

This component works for desktop and is mobile responsive.

To start off, **insQuote** displays the option to select the product being quoted. Here's what it looks like:

![insQuote LWC Coverages tab with buttons and Add a product option highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquote_800.png)

After a product is selected, the subsequent options are introduced based on the product structure. Here's an example of what it could look like after selecting a product:

![insQuote LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insquotefilled_800.png)

When it's been populated with information, **insQuote** LWC also displays:

1. Icon for the product
2. Product name
3. Total Premium
4. Icon for the insured item
5. Insured item name
6. One or more insured item attributes
7. Insured item deductible
8. Insured Item

The LWC also displays **Rate** if the quote has been modified.

## What Users Can Do on this LWC

With the top-level **insQuote** LWC, users can:

- Add products

When a product is added, **insQuote** acquires child LWCs. After this, **insQuote** can be used to:

- Add insured items
- Add or remove coverages
- Modify coverage attributes
- Edit insured items
    
    Look for the pencil icon.
- Delete products
    
    Look for the trashcan icon.
- Delete insured items
    
    Look for the trashcan icon.

## What this LWC Does

The **insQuote** LWC is a container for the quote product list. It fetches the Quote line items and displays them as a list on the page.

If there are no products added, **insQuote** adds the root products to the page as the user builds the quote from scratch.

## Services Called by this LWC

**insQuote** doesn't call any services.

## Other LWCs Used by this Component

**insQuote** includes these components:

- **lodash**
- **pubsub**
- **utility**
- **date\_fns**
- **insCreateVersion**
- **insPolicyManagement**
- **insQuoteSingleRoot**
- **insQuoteLargeGroup**
- **insQuoteProductList**