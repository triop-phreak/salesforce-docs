---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc872968019596aaec36ddf3118aad205a55febc6cbc892e4910b39beb47c2c2
title: Customize the Clienteling Layout in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_clienteling.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e4f59b738f158ea8c801c7fddf329652660a61388a988065ca62d46cce27f6f
description: Customize how clienteling displays in the POS app by configuring the layout through app config settings or by creating a custom clienteling profile layout. After you customize the layout, make clienteling accessible to store associates through the user icon or a deep link.
products:
  - Commerce
release: "264"
---
# Customize the Clienteling Layout in Point of Sale

Customize how clienteling displays in the POS app by configuring the layout through app config settings or by creating a custom clienteling profile layout. After you customize the layout, make clienteling accessible to store associates through the user icon or a deep link.

## Set Up Clienteling with the App

Setting up clientling through the app pulls in a hard-coded screen to the app that you can customize in the app config settings.

1. Go to **Modules** | **Clienteling**.
2. Edit the settings shown.
    
    ![Clienteling app configuration settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_modules_settings.png)
3. Save the config and reload the app.

## Set Up Clienteling in the Profile Layout

The clienteling profile layout is constructed with the Layout Editor, which allows for greater flexibility than the app view. However, the Editor doesn't support some features, such as messaging, add to black book, and preferences.

1. Go to **All Layouts**.
2. Select **Add From Template**.
3. Select **Clienteling Profile**, and select a font, then publish the layout.
4. Edit the app config.
5. Select the clienteling profile layout that you just created.
6. Save the config and reload the app.

## Expose Clienteling with the User Icon

To expose clienteling in the store associate app, you can display the clientling user icon.

1. Edit the app config.
2. Enable **Show Clienteling Icon**.
3. Save the config and reload the app.

## Expose Clienteling Using a Profile Deep Link

To expose clienteling in the store associate app, you can use a profile deep link from the hamburger or layout menu, use a Clienteling deep link to link to the clienteling functionality. If a customer is selected, the deep link launches the customer profile layout. Otherwise, it navigates to the customer search screen.