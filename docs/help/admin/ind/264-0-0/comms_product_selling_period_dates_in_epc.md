---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d625fd313b1dd7849cc3b58a83a0fb5eea051661ef16c2e7c91d5d24d5197f5
title: Product Selling Period Dates in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_selling_period_dates_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_selling_period_dates_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7232fada2fcdb03f298a9820e1d0251f739bd9146e0f1858bf9bc1e18491710
description: Product Selling Period Dates allow you to set the selling period, the fulfillment start date, and a date to retire commercial products. The selling period is the time period between the selling start date and the selling end date of a product, and it controls when the product can be ordered or sold.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Selling Period Dates in EPC

Product Selling Period Dates allow you to set the selling period, the fulfillment start date, and a date to retire commercial products. The selling period is the time period between the selling start date and the selling end date of a product, and it controls when the product can be ordered or sold.

The fulfillment start date supports pre-orders for commercial products that are can be fulfilled at a later date. An end of life date is used to retire commercial products when the business decides to discontinue selling or supporting permanently.

Starting in Fall '18, you can create products in the shared catalog with the following dates:

- Selling Start Date( **vlocity\_cmt\_\_SellingStartDate\_\_c**): This defines when the commercial product can be ordered and sold.
- Selling End Date (**vlocity\_cmt\_\_SellingEndDate\_\_c**): This defines when the commercial product can be stopped from ordering. Changes to existing assets are supported after the end of selling and before it is retired (applies only to Cart APIs).
- Fulfillment Start Date (**vlocity\_cmt\_\_FulfilmentStartDate\_\_c**): This defines when the commercial product is ready to be fulfilled. By default, this is same as the selling start date but can be a future date.
- End Of Life Date (**vlocity\_cmt\_\_EndOfLifeDate\_\_c**): The EOL date of a product is the date on which the commercial product is no longer supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

These product selling period fields have a data type of Date/Time and are intended for commercial products only. Technical products and promotions do not use these fields and should continue to use the existing effectivity date fields. Assets do not use these fields.