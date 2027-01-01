---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06578c98c9a442b7d566e10ddc81a5df5ead14b4a412742abe81ba3a910d704c
title: Turn Quotes into Orders with Self-Service Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_rfq_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_rfq_enhancements.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 759df2f935f495376b67220601cd4fa82774d9499f82c85f8a4cce778a70d9b5
description: Speed up the purchasing process by letting B2B buyers transition a quote into the cart for checkout. A buyer can move approved quotes to purchase items at negotiated prices without the assistance of a sales rep or copy items from unapproved quotes to purchase them at list price. Get buyer attention sooner by providing authenticated users and unauthenticated guest users an option to request quotes directly from the Product page.
products:
  - Cross Cloud
release: "262"
---
# Turn Quotes into Orders with Self-Service Checkout

Speed up the purchasing process by letting B2B buyers transition a quote into the cart for checkout. A buyer can move approved quotes to purchase items at negotiated prices without the assistance of a sales rep or copy items from unapproved quotes to purchase them at list price. Get buyer attention sooner by providing authenticated users and unauthenticated guest users an option to request quotes directly from the Product page.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions.

**How:** In Experience Builder, drag the Request Quote component to your Product Detail page. To move an approved quote to the cart, buyers open the quote and click **Accept & Buy**. To add the Request for Quote button to the Product page, remove the **Product Detail Purchase Options** component and add it again. In the **container** slot, drag in the **Request Quote for Product** component. Then, select **Product Detail Purchase Options** and under **Add to List Button**, select **Show as Link**.

![Image showing the Quote Details page with an option to accept and buy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_262_comm_quote_to_cart.png)

#### See Also

- [_Salesforce Help_: Manage Quotes in B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_request_for_quote.htm&language=en_US)