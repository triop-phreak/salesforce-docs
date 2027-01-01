---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee07916fb5e94f275fa4669a78b9c22ed9f93b84b8ae1533d1238a81debe007
title: insQuoteProductList Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insquoteproductlist_lwc_611812.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquoteproductlist_lwc_611812.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe13dad6f4bb7b7246c59d9f6a4f8c676c13ca3c5e3f5e2927189ad987ddf267
description: This component shows the list of eligible products that can be added to start building the quote.
products:
  - Insurance
release: "264"
---
# insQuoteProductList Lightning Web Component

This component shows the list of eligible products that can be added to start building the quote.

This component works for desktop and is mobile responsive.

Here's what it looks like in the user interface.

![insQuoteProductList LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquoteproductlist_800.png)

The **insQuoteProductList** LWC displays:

1. A search field
2. **Product Name** with **Product Family**, **Line of Business** and **Type**.
    
    Users can customize this from the **Custom Settings**.
3. **Add**, **Reset**, and **Cancel** buttons
4. **Next** and **Previous** buttons

## What Users Can Do on this LWC

- View the complete list of available products.
    
    Use the **Next** and **Previous** buttons to navigate the list
- Customize the columns in this modal.
    
    To customize columns, navigate to **Product List: Custom Settings** > **Mange Insurance Configuration Setup** > **Edit ProductSearchFields** > **Add Product fields in Setup Value**.
- Search for a product.
- Select one or more products to add to a quote.
- Add products to a quote.
- Undo currently selected products.
- Close the modal.

## What this LWC Does

- Adds selected product to `selectedProductIds` list.
- Sends `selectedProducts` to insQuote component, which then adds these products to the Quote page.

## Services Called by this LWC

**insQuoteProductList** calls the following service:

- [InsProductService:getEligibleProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__geteligibleproducts.htm&release=264.0.0&type=5 "Use this service to find and return a list of products that match the criteria you specify.")

## Other LWCs Used by this Component

**insQuoteProductList** uses these components:

- **pubsub**
- **input**