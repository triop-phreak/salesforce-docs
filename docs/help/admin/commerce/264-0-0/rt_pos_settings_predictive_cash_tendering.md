---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4220e2ede9879a97e160d047e8bc430aa04897fb69092c2498da24c7cb7999b8
title: Predictive Cash Tendering in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_predictive_cash_tendering.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_predictive_cash_tendering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 712f1f977aa8a86c08cf7ab81c2293fa0d41e734590d1d3c37cb32ead0532296
description: Point of Sale's Predictive Cash Tendering improves efficiency during the cash tendering process. Enable the feature to allow the POS app calculate up to five predicted cash-tender amounts. Select a predicted cash tender amount or manually enter it in the text field.
products:
  - Commerce
release: "264"
---
# Predictive Cash Tendering in Point of Sale

Point of Sale's Predictive Cash Tendering improves efficiency during the cash tendering process. Enable the feature to allow the POS app calculate up to five predicted cash-tender amounts. Select a predicted cash tender amount or manually enter it in the text field.

Prerequisites

- Modern POS App build: 8.8.1 and later
- Platform Support: iPad, iPhone
- Offline Support: yes

The POS app calculates up to five predicted cash-tender amounts with this logic:

- The exact order amount will always be the first option.
- The next multiple of 5 after the exact order amount.
- The next multiple of 10 after the exact order amount.
- The next multiple of 20 after the exact order amount.
- The next multiple of 50 after the exact order amount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

If any of the previous values are duplicates, only one of them is displayed.

## Configure the CMS for Predictive Cash Tendering

1. In CMS, go to **Apps > All**.
2. Edit your selected app configuration.
3. Under **Modules**, go to **Cart**.
4. Turn on **Enable Predictive Cash Tendering**.
5. Save your changes and relaunch the POS app. ![The Cart screen in the CMS, where you turn on Enable Predictive Cash Tendering.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cash_tender_cms.png)

## Cash Tendering App Flow

After selecting the cash-tendering deep link on the cart, you'll be prompted with this interface.

![The Cash Payment window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cash_drawer_interface.png)

You can select one of the predicted cash tender amounts or manually enter the ‌cash tender amount in the text field. If a predicted cash tender amount is selected, the value automatically populates in the text field as shown in the next screenshot.

![The Cash Payment window in the POS app with a cash amount automatically selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_enter_cash_tender.png)

After selecting **Open Drawer**, the cash drawer opens. The selected option or amount is confirmed and becomes unavailable. After the transaction finishes, you'll be directed to the **Order Confirmation** screen.

![The Cash Payment window in the POS app, where you enter a cash amoutn and select Done at the bottom of the window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_open_drawer.png)

## Limitations

This feature is only supported via the cash tender cart option in the unified cart screen. The multitender screen won't show predictive cash tendering options if this feature is enabled.