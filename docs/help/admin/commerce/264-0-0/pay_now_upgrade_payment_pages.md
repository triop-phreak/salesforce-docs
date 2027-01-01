---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72817e61f3ac50ae0f9651e95023de6a3c23c0e8bf4bd71c05ad35d733d06d65
title: Upgrade Pay Now Stores Created Before Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_upgrade_payment_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_upgrade_payment_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc970272f702112b7a032bbf55ed69f481c183fd5e5f3ea63585a12d841ea4f
description: If you have a Pay Now store created before Winter ’24, upgrade the payment page components to improve the layouts, ensure express checkout options, and to enable one-click checkout.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Upgrade Pay Now Stores Created Before Winter '24

If you have a Pay Now store created before Winter ’24, upgrade the payment page components to improve the layouts, ensure express checkout options, and to enable one-click checkout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, find and select **All Sites**.
3. For the site you want to upgrade, click **Workspaces** and select **Administration**.
4. Click **Login & Registration**, and under Universal Registration, allow self-registration and passwordless login via the Universal Registration API.
5. Save your changes, and exit Setup.
6. Go to the store home page, and from the Store dropdown menu, select the Pay Now store that you want to upgrade.
7. Select **Website Design**, and click **Experience Builder**.
    1. From the Pages menu, select **Checkout**
    2. On the Checkout page, remove the Pay Now Checkout (deprecated) component, and replace it with Pay Now: With Products.
    3. From the Pages menu, select **Pay**.
    4. On the Pay page, remove the Pay Now (deprecated) component, and replace it with Pay Now: Predefined Amount.
    5. Exit Experience Builder.

When a customer clicks a payment link, they see a refreshed page layout. If it’s their first transaction, the shopper has the option to save their information and become a registered user.

![Updated Pay Now payment page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/pay_now_improved_pay_page.png)

Registered customers can check out faster at their next visit with one-click checkout.

![Pay Now page with one-click checkout code confirmation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/paynow_upgraded_page.png)

#### See Also

- [Salesforce Pay Now](https://help.salesforce.com/s/articleView?id=commerce.pay_now_intro_prereqs.htm&language=en_US)
- [Payment Link Types](https://help.salesforce.com/s/articleView?id=commerce.pay_now_link_types.htm&language=en_US)