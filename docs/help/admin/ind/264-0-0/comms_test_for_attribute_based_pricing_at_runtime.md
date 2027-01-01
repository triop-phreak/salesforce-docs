---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7ff07270202f2ea515e662967c2cf086847b94014897546ab8d87349fc8fbd0
title: Test for Attribute-Based Pricing at Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_test_for_attribute_based_pricing_at_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_test_for_attribute_based_pricing_at_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 324eea0fd62c2eeebdb4c1832d8127b210a1d8f36b059c1e6714b092125e941e
description: To test attribute-based pricing, create an order and add a product to the cart that is listed in your calculation matrix. Set the attributes (or fields, if you have implemented range attribute-based pricing) as needed to trigger the attribute-based pricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Test for Attribute-Based Pricing at Runtime

To test attribute-based pricing, create an order and add a product to the cart that is listed in your calculation matrix. Set the attributes (or fields, if you have implemented range attribute-based pricing) as needed to trigger the attribute-based pricing.

After the change to the line item is saved, click the price details icon on the recurring charge or the one time total.

**Price Details icon**

![Price Details Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/price_details_icon.png)

In the **Details** dialog box, the name of the calculation procedure that was used to price the line item is displayed.

**Pricing Details dialog box**

![Pricing Details Dialog Box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/details_dialog.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note If a line item is impacted by both an Attribute-Based Pricing (ABP) and a manual adjustment or override, the system displays the ABP price with a strikethrough and show the final, adjusted value preceding it. This visual indicates that manual adjustments take precedence, as they are applied after the initial ABP is determined within the Pricing Plan.