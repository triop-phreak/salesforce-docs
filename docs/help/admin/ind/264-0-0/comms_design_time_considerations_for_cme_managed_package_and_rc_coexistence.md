---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4f82cfed0bd85e6ea84e705e18e7efd69f22d5bf80d8b36b9f70223939f8ac7
title: Design Time Considerations for CME Managed Package and RC Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_design_time_considerations_for_cme_managed_package_and_rc_coexistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_design_time_considerations_for_cme_managed_package_and_rc_coexistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c906c03cea9cacf533cdca58bc6527ff293dc4ca22957cb47ddf08ba110f2648
description: Design time covers all configuration tasks that an admin, product designer, pricing designer, or fulfillment designer completes before end users interact with the system. This includes designing products, pricing, promotions, catalogs, offers, fulfillment, and so on. The CME product Lightning page is assigned to CME MP apps (Product Designer, Industries CPQ, and Pricing Designer), and the RC product page to RC apps (Product Catalog Management, Price Management, RC).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Design Time Considerations for CME Managed Package and RC Coexistence

Design time covers all configuration tasks that an admin, product designer, pricing designer, or fulfillment designer completes before end users interact with the system. This includes designing products, pricing, promotions, catalogs, offers, fulfillment, and so on. The CME product Lightning page is assigned to CME MP apps (Product Designer, Industries CPQ, and Pricing Designer), and the RC product page to RC apps (Product Catalog Management, Price Management, RC).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

- **[Product and Catalog Design](https://help.salesforce.com/s/articleView?id=ind.comms_product_and_catalog_design.htm&release=264.0.0&type=5)**  
    Salesforce standard behavior doesn’t isolate products by app (CME MP and RC), which cause confusion between CME MP and RC records. Record types, app-specific Lightning pages, and custom list views to keep the two product designs (CME MP and RC) clearly separate.
- **[Pricing, Promotion, and Discount Design](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_promotion_and_discount_design.htm&release=264.0.0&type=5)**  
    Pricing has two layers. The app-native engine objects such as priceList, priceListEntry, promotions, and discounts in CME MP. For RC they’re product selling model, adjustments, and promotions. These objects are genuinely separate objects and are isolated. You don’t need a differentiator here. Both apps (CME MP and RC) share standard objects like Pricebook and Pricebook Entry, storing their data as separate records within the same object. Therefore, you need a differentiator to distinguish the records for each app.
- **[OM and DRO Fulfillment Design](https://help.salesforce.com/s/articleView?id=ind.comms_om_and_dro_fulfillment_design.htm&release=264.0.0&type=5)**  
    OM/OM+ and DRO use fully separate, non-colliding objects. However, the platform doesn’t prevent a single product from being wired into both engines, making strict app-scoped design and record type differentiators essential.