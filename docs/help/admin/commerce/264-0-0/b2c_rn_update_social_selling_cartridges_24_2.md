---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6457dc3d6e1b2f60f226671e714e9f641901f246b61c30bc1aa90b159b9f61a1
title: Update Social Selling Cartridges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_update_social_selling_cartridges_24_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_update_social_selling_cartridges_24_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ab7b0d615dfa8bea55951711de96e59349d4d8f99c03e5057252645a18fb88
description: Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel-specific functionality.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Social Selling Cartridges

Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel-specific functionality.

**Tik Tok**

- Customers who have operations in the UK can now sell on TikTok. To send order status updates to TikTok, UK customers must use the processOrderUpdatesHook. The order status job to sync order statuses is for US operations only.
- Event tracking for TikTok includes Salesforce as the partner name in the conversion API requests to TikTok.
- The create order controller supports shipping price adjustments. The create order controller now maps price adjustments to the shipping charges resulting from seller-funded or TikTok-funded discounts.
- Reason code `canceled_by_tiktok` is now supported. When TikTok cancels an order because of fraud and uses the reason code `cancelled_by_tiktok`, the Salesforce Commerce Cloud order status is set as canceled, even if the order is shipped.
- The scalability of TikTok server-side activity tracking is improved. You can now store multiple events in one custom object.
- To improve output file order, the feed generation is enhanced. The notification for the deleted file is sent first so that the products are deleted on TikTok first, and then the full feed is consumed.