---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f0bce676bc8cb309386b4cd8bacc7bf539522e809ff64890a7af209824e57c
title: Release Resources and Reverse Payments for Failed B2B Commerce Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_placeorderinteractions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_placeorderinteractions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aded6a3db9fef9a63c5e8ffc6a86b2db0f48e0fc72a4df2ddd38d08763ad007f
description: You can specify that when an order fails in your B2B store, reserved resources, including inventory reservations and coupon redemptions, are automatically released. You can also configure your store to automatically reverse payments associated with the failed order.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Release Resources and Reverse Payments for Failed B2B Commerce Orders

You can specify that when an order fails in your B2B store, reserved resources, including inventory reservations and coupon redemptions, are automatically released. You can also configure your store to automatically reverse payments associated with the failed order.

1. To automatically release resources:
    1. In the navigation sidebar, click **Settings** and then select **Checkout**.
    2. Go to **Post-Order**.
    3. Enable **Release reserved resources on failed orders**.
        
        With this setting enabled, inventory reservations and coupon redemptions are automatically released when an order fails.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note If you're using [Streamlined Place Order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html) with the **Release reserved resources on failed orders** setting enabled, when a customer places an order and the payment isn't confirmed by the payment gateway in time, then the order is marked as having failed. The resources reserved for the order are released. If the payment gateway confirms the payment later, then the payment isn't automatically reversed, because the order's already failed, and you could end up with orphaned payments. To identify and reverse orphaned payments, enable the Orphaned Payments sweeper job. See [https://help.salesforce.com/s/articleView?id=commerce.comm\_orphanedpayments.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.comm_orphanedpayments.htm&language=en_US).
    
    To automatically reverse payments, enable the CheckoutReverseAuthEnabled permission.
    
    To enable this permission, contact your Account Executive. With this permission enabled, payments for failed orders are automatically reversed.
    
    Alternatively, use the [Capture and Refund Payments from the Payment Workspace](https://help.salesforce.com/s/articleView?id=commerce.payments_workspace_actions.htm&language=en_US) and [Payment Authorization Reversal Service](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_rev_service_api.htm) APIs to implement a custom process to configure your store to reverse payments for failed orders.

#### See Also

- [Orphaned Payments in Your B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_orphanedpayments.htm&release=264.0.0&type=5 "Orphan Payments Sweeper automatically reverses or refunds payments that were authorized or captured at checkout but never tied to a completed order. The sweeper prevents funds from remaining stranded when a checkout is interrupted or abandoned. For abandoned authorized payments, the sweeper reverses the authorization or refunds the captured amount. The number of days required for the reversal or refund depends on the payment method.")