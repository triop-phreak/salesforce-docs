---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8075185449186643b6e6fdf3276f8611a53c6019d2177ebc321673a28930ef79
title: View Inventory Transfer History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_view_inventory_transfer_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_view_inventory_transfer_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c94cabb6b02b7fb2e60168b5407634550f501f31d23b1c60d83a61253108bf56
description: Access a list of Store-to-Store, Corporate, and Return to Vendor (RTV) transfers in the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# View Inventory Transfer History

Access a list of Store-to-Store, Corporate, and Return to Vendor (RTV) transfers in the Point of Sale (POS) app.

Prerequisites:

- Modern POS App build: 5.8.2 and later
- Platform Support: iPhone & iPad
- Offline Support: no
- Technical Prerequisites: One or more inventory transfers are needed in order for the POS app to show the history.

Set up a deep link in Point of Sale CMS to add the Transfer History function to the Retail Cloud POS app

The deep link can be launched from a layout or from the hamburger menu.

1. Create a layout or use a preexisting one.
2. Select a cell.
3. Add any of these deep links:
    1. **Deeplink > Store Associate > Inventory Management > History of Transfers (Both Incoming and Outgoing)**—Shows all completed transfers
    2. **Deeplink > Store Associate > Inventory Management > History of Incoming Transfers**—Shows all completed transfers with a destination as the current store ID, that is, coming in the store.
    3. **Deeplink > Store Associate > Inventory Management > History of Outgoing Transfers**—Shows all completed transfers, which have source as the current store ID, that is, going out of the store.![The inventory transfers deep links available to choose from the Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_inventory_tranfers_deeplink.png)

## View Inventory Transfers in Point of Sale

After completing store-to-store, corporate, or Return to Vendor (RTV) transfers, associates can access the transfer history using a deep link in the POS App.

### Accessing Transfer History

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important For this information and walkthrough, one or more Store-to-Store or Corporate or RTV transfers needs to be made.

After setting a deep link, associates can access the history of transfers by tapping the cell in the corresponding cell in the layout.

![The available trasnfers for which to view reports in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_transfer_history_pos_app.png)

### Transfer History

After the transfers are completed, they show on the **Transfer History** screen. This list includes both Store-to-Store, Corporate transfers, and RTV transfers.

![The Transfer View for past transfers in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_sts_cts_rtv_transfer_history.png)

### Transfer Details

Associates can view the details of each completed transfer by tapping on the transfer list item. Then, they'll be taken to a **Transfer Details** screen.

![Transfer details for a particular transfer, including inventory and amount, in the Retail Cloud POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_transfer_history_details.png)