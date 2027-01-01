---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48cbbb63f09e9a6448ad4bd00fa7846226327635c7414f661558e5e008303b98
title: Region Support in POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_region_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_region_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c378572c1b96ef29b260bc5cb698458d4ade1b324eca6ef87641f3ba2d7804b0
description: Localize the POS app to make sure that your users see the correct language and region. Change the language in the app by setting the language in the device or by using the region deep link to switch the app language, independent of the device's language.
products:
  - Commerce
release: "264"
---
# Region Support in POS App

Localize the POS app to make sure that your users see the correct language and region. Change the language in the app by setting the language in the device or by using the region deep link to switch the app language, independent of the device's language.

## Configure Merchant Language

The language designation that needs to occur after the merchant account is created. For CMS configuration, refer to the [Multi-Language article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multi_language_support.htm&release=264.0.0&type=5 "POS supports multiple languages in the same country, which benefits merchants in different locales across the globe.").

This language selection is tied to the product feeds, receipt templates, layouts, and special strings localized on the CMS.

For language support during merchant creation, contact your Customer Success Manager for further assistance.

## Backend Localization

In some cases, ‌errors reported by the backend system are shown to the user. In such cases, localize the error strings returned by the backend.

## Configure the Language and Region in the POS app

Set the language and region in the Regtail Cloud Point of Sale (POS) app to localize the user experience. The app renders in the selected language by using the device settings or a region deep link. Use the device settings to change the language or region.

### Configure Device Settings

You can switch languages and regions on the POS app if you set multi language and regions during merchant creation.

#### Change the language but stay in the same region

1. On your iPad, go to **Settings > General**. ![The Language & Region setting on an iPad.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_change_ipad_general.png)
2. Select the iPad language of your choice. ![The iPad Language window where you change to a language that Salesforce supports.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_change_ipad.png)
3. Log In to your POS app. The language updates to your choice, while the region remains the same. ![The iPad product description in the language that you selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_change_done.png)

#### Change the language and the region

The language changes accordingly, and the app switches to the app configuration under the selected region. It shows the system's default language (English) if the selected language isn’t supported.

1. On your iPad, go to **Settings > General**. ![The Language & Region setting on an iPad.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_change_ipad_general.png)
2. Select the iPad language and select the region of your choice. ![The Region Change window on an iPad.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_region_change.png)
3. Log In to your POS app. The language and region update to the ones you selected.![The Product Description on the iPad, with the region changed to reflect your selection. The currency in the screenshot is in Euros rather than US dollars.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_lang_region_change_done.png)

### Region Picker

The **Region picker deep link** is a functionality provided by the Modern POS platform. Merchants can embed this deep link in a hamburger menu or a layout.

![The Region Picker Deep Link in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_region_picker_deep_link.png)

If the app is running and the store associates select this deep link, the app presents a language and region selection. Configure these regions and languages on the backend. In the screenshot, **en\_US** is supported, so only one option is shown.![The language and region selector in the Region Picker Deep Link on the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_region_picker_contents.png)

In a different merchant app, the merchant supports multiple regions, so the UI shows all possible regions to select from.

![Multiple regions to pick from in the Deep Link in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_region_picker_multiple_regions.png)