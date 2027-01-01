---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22cb08abe5bf821fa5bc4845213959d80474a139d388172739e48c547c3380c0
title: Create Not on File Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_custom_not_on_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_not_on_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d88cd616289b47f3d7eccae36654d41f89b0a9eec523120132f485060204dca5
description: The Point of Sale app offers an option to add Not on File items (products not listed in the Feeds) into the cart. Store associates can continue to add these items to the cart and finalize the checkout process.
products:
  - Commerce
release: "264"
---
# Create Not on File Items

The Point of Sale app offers an option to add Not on File items (products not listed in the Feeds) into the cart. Store associates can continue to add these items to the cart and finalize the checkout process.

- Modern POS App Build: 5.5.2 or above
- Platform Support: iPhone & iPad
- Offline Support: Yes

## Enable POS Settings

This section lists the necessary POS settings for enabling the Not on File feature:

1. Go to **Store Management** | **Store Settings**.
2. Enable the flag, Is item not on file feature enabled for this merchant.
3. Save your changes.
4. Go to**Store Management** | **Store Settings** | **Modules** | **Tax**.
5. Add the tax class for the Not on File item under Tax Class to Be Set for Not on File Items. - notOnFileProductTaxClass.
6. Add the zero tax class for the Not on File item under Tax Class to be Set for Not on File Items when the Tax to be charged is 0% - notOnFileProductZeroTaxClass.
7. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note notOnFileProductZeroTaxClass must be set to a valid zero percent tax class which is available in the merchant tax feed.

## Create a Not on File Layout

This section lists the steps for configuring a layout to add Not on File items in the cart.

1. In CMS, go to **Apps** | **All**.
2. Edit the app config that will have the Not on File form.
3. Go to **Modules** | **Cart**.
4. Under Cart Options Layout, click the pencil icon to the right.
5. Create or select a cell.
6. On the right toolbar menu, click **Deeplink** | **Cart Options** | **Add Product Not on File deep link**.
7. Set the deep link and save the changes.

## POS Behavior

When an associate clicks on the deep link on the cart, they will be prompted to add details of the Not on File item. For app builds 9.2.1 and earlier, the associate layout will only display the following layout.

![The POS app shows a prompt for details about a not on file item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_not_on_file_pos1.png)

However, for app builds 9.3.1 and newer, the layout has been enhanced with three OPTIONAL fields: Style ID / Variant Group ID, Color, and Size. On the layout, the associate can either enter the SKU number or scan the bar code. The toggle, Is this a taxable product, will determine if the Not on File product will inherit the tax class set in the "notOnFileProductTaxClass" or "notOnFileProductZeroTaxClass" store settings.

![The POS app shows a prompt for details of a not on file item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_not_on_file_pos2.png)

Once the item is added it will be processed and added to the cart successfully. If the same item is scanned or added again then it will increase the quantity of the already added item in the cart.

![The POS app shows a not on file item in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_not_on_file_pos3.png)

## Known Issues & Restrictions

- The POS accepts Not on File items offline. These items are synced with the server, once the POS goes online. Due to this, the POS cannot recognize an already added Not on File item until the POS has synced online and refreshed the product feed for local use.
- When creating a Not on File item offline, the POS is unable to retrieve the correct tax class as this requires an online sync.