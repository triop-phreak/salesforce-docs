---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6845350f29183a3c7d490ded578d44d88b52df86abbfcdfc6fee2e36a6a514f4
title: Turn on Sales Attribution in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_track_sales_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_track_sales_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d25fa24dc0a1aabd8262a22422d7aa1297d5add008ebd506508749be48a5a46
description: Set sales attribution at either the order level or the item level so associates can get credit for the sales they make and you can track their performance.
products:
  - Commerce
release: "264"
---
# Turn on Sales Attribution in Point of Sale

Set sales attribution at either the order level or the item level so associates can get credit for the sales they make and you can track their performance.

View sales attribution data in Reporting and Analytics in Store Management. See [Access Sales Attribution Reports in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_attribution_reports.htm&language=en_US&type=5#rt_cms_reports_sales_attribution_reports).

- Modern POS app Build: 5.0134 or greater
- Platform Support: iPhone & iPad (or iPad only) or (iPhone only)
- Offline Support: Partial with limitations
- Technical Prerequisites: Complete list of all store associates (via feed or API integration)

## Turn on App Settings

1. Go to **App Config** | **Modules** | **POS**.
2. Edit the Sales Attribution setting. To attribute sales to a store associate, turn on **Enable Sales Attributions**.
3. (Optional) Select a default sales attribution policy:
    - Logged in user: Sales are attributed to the logged-in associate on the register.
    - House Account: Sales are attributed based on a specific house account value.
    - None: Sales aren’t attributed.
4. Select Sales Attribution Levels:
    - Order level: Attribution applies to the entire order.
    - Item level: Attribution applies at the item level.
5. (Optional) To attribute sales to unregistered associates at the point of sale, turn on **Free Text Sales Attribution**.
6. (Optional) To assign custom attribution percentages at the point of sale, turn on **Allow Associate to Override Sales Attribution**.
7. (Optional) To assign attributions to multiple associates, turn on **Enable Multi Associate Attributions**.

## Turn on Server Settings

1. Go to **Advanced** | **Server Settings**.
2. Turn on **Category Search Exact server**.
3. Create a layout, deep link, and so on

## POS Behavior– Sales Attribution

This function is used for giving the appropriate salesperson credit for a sale. If a sales associate helped a customer, scan the first item and select Sales Attribution (pencil icon). Select the sales associate that helped the customer. The sales associate is tagged for that item and items scanned after the first item.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Sales associates can switch between sales attribution at any time during the transaction.

![The POS app highlighting the attribution for a sale.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_track_sales_attribution_pos.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- Depending on the configuration of your POS, attribution is either set at the item or order level.
- Depending on the configuration of your POS, attribution by default may be set to the associate logged in on the register where the transaction is occurring, a house account value, or not have a default populated at all.