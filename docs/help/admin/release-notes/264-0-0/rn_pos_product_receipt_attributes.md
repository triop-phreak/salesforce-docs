---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d36c59a20275355ecd9cb66a64b981309151a123cfe05710d2d4c1f9a13e0e72
title: Boost Post-Purchase Transparency with Tailored Product Details on Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_product_receipt_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_product_receipt_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b32fb41cd9ad638547e37e0aed582a491a3de9a537e136b917c3da0fbce06a6
description: Build customer trust and simplify order verification by showing clear, relevant product attributes directly on receipts. Including specific item details like brands or tax codes on both physical and digital receipts gives customers complete post-purchase clarity. Detailed line items help lower post-sale support requests and ensure consistent compliance across all your retail touchpoints.
products:
  - Cross Cloud
release: "264"
---
# Boost Post-Purchase Transparency with Tailored Product Details on Receipts

Build customer trust and simplify order verification by showing clear, relevant product attributes directly on receipts. Including specific item details like brands or tax codes on both physical and digital receipts gives customers complete post-purchase clarity. Detailed line items help lower post-sale support requests and ensure consistent compliance across all your retail touchpoints.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Product** and configure the **Product Attributes to Include on Receipts** field. Add the {ProducReceiptAttributes} tag to the product section of the email template, and the :ps\_p\_receipt\_attributes tag to the product section of the print receipt template.

![Product Attributes to Include on Receipts setting in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_product_receipt_attributes.png)

#### See Also

- [_Salesforce Help:_ Configure Custom Product Attributes on Point of Sale Receipts (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_product_attributes.htm&language=en_US)