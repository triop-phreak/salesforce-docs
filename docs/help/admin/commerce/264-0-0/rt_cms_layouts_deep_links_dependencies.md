---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f6dc0665be8b48fb2edd4e05ce4aa87483616959e36edd0edb676eadc43425
title: Configure Deep Link Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a84f134b538f41bdac61455f531dcf14bbedbf90c632f2a03bbe9490f71c0d
description: Deep links in the POS app can launch specific views, but some require additional configurations. Learn which deep links need dependencies and how to set them up to avoid errors and ensure smooth functionality.
products:
  - Commerce
release: "264"
---
# Configure Deep Link Dependencies

Deep links in the POS app can launch specific views, but some require additional configurations. Learn which deep links need dependencies and how to set them up to avoid errors and ensure smooth functionality.

For example, the Set Gift Card Tender deep link in the Cart Options Layout will not work unless Gift Card is configured as a supported tender under Store Settings.

## Configure Store Search Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}**.
2. Edit your app config.
3. Go to **Modules** | **Store Locator**.
4. Enable the Store Locator flag.

POS Error Shown: No

## Configure Wishlist Deep Link

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The default/built-in wishlist has been deprecated. To use wishlist functionality, you must configure a data source using the Service Provider Interface (SPI) or integrate with an external system such as Demandware or an ERP system.

1. Configure your wishlist data source using SPI or an external integration (Demandware/ERP). For detailed information on implementing the Wishlist SPI, see [Wishlist SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/wishlist-spi?meta=Summary).
2. In CMS, go to **Integrations** | **Customer 360 Configuration**, and select **Service Provider Integration (SPI)** for the Wish List module.
    
    If you skip this step, the wishlist stays empty in the customer profile and the heart icon doesn't work on the product details page. For more information, see [Configure Customer 360 Clienteling for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_customer_360_config.htm&release=264.0.0&type=5 "Configure the connector or service that powers each Customer 360 area in the POS app, giving store associates a unified view of customer data from Commerce or Service. The configured connector or service applies only to the Customer Profile, Address, and Wish List flows.").
3. In CMS, go to **Apps** | **Store** | **{your app config}**.
4. Edit your app config.
5. Go to **Modules** | **Wishlists**.
6. Enable the Wishlist flag.

POS Error Shown: No

## Configure Product History Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}**.
2. Edit your app config.
3. Go to **Modules** | **Search**.
4. Enable the IPadProductHistory flag.

POS Error Shown: No

## Configure Open Drawer Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}**.
2. Edit your app config.
3. Go to **Modules** | **Peripherals**.
4. Enable the HasHardwarePrinter flag.

POS Error Shown: No

## Configure No Sale Transaction Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}**.
2. Edit your app config.
3. Go to **Modules** | **Peripherals**.
4. Enable the HasHardwarePrinter flag.
5. Go back to CMS, go to **Store Management** | **Store Settings** | **Store Register**.
6. Under Till Management, make sure Auto is NOT selected.

POS Error Shown: Yes

## Configure Current Cash Drawer Deep Link

1. In CMS, go to **Store Management** | **Store Settings** | **Payment**.
2. Under Supported Tenders, Cash needs to be configured.
3. If a register is configured, go back to Store Management.
4. Go to Registers and select a store.
5. Edit a register by clicking on the pencil icon to the right.
6. Under Supported Tenders, Cash needs to be configured.

POS Error Shown: Yes

## Configure Offline Mode Deep Link

1. In CMS, go to **Store Management** | **Offline Configuration**.
2. Enable the Support Offline Mode flag. For more details on offline mode and related settings, refer to [POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online.").

POS Error Shown: No

## Configure Offline Logs Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}**.
2. Edit your app config.
3. Go to **Modules** | **POS**.
4. Enable the Support Offline Mode flag.

POS Error Shown: Yes

## Configure Safe Management Deep Link

Manager Role access is required. For more information, see [App Config Segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app.htm&release=264.0.0&type=5 "Customize and manage multiple app configs to tailor the appearance and behavior of POS for different use cases or segments, ensuring each register uses the most appropriate settings for its specific scenario. This flexibility enhances user experience and operational efficiency.").

POS Error Shown: Yes

## Configure Print And Email Receipt Deep Link

1. In CMS, go to **Layouts Pages** | **Order Confirmation**.
2. Select Add From Template.
3. Select the Order Confirmation layout.
4. Configure the layout.

POS Error Shown: No

## Configure Print And Email Gift Receipt Deep Link

1. In CMS, go to **Layouts Pages** | **Order Confirmation**.
2. Select **Add From Template**.
3. Select the Order Confirmation layout.
4. Configure the layout.

POS Error Shown: No

## Configure Print SKU Level Gift Receipt Deep Link

1. In CMS, go to **Layouts Pages** | **Order Confirmation**.
2. Select **Add From Template**.
3. Select the Order Confirmation layout.
4. Configure the layout and publish it.

POS Error Shown: No

## Configure Set Cash Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under Supported Tenders, Cash needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: Not Always

## Configure Set Credit Card Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under Supported Tenders, Credit Card needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: Not Always

## Configure Start In Store Pay By Link Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under Supported Tenders, In-Store Pay By Link needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: Not Always

## Configure Start Remote Pay By Link Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under Supported Tenders, Remote Pay By Link needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: Not Always

## Configure Set Gift Card Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under Supported Tenders, Gift Card needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: Not Always

## Configure Set Finance Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Supported Tenders**, Finance needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either **Advanced Cart Options Layout** or **Cart Options Layout**.

POS Error Shown: Not Always

## Configure Start Multi Tender Flow Deep Link

See [Multi-Tendering on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.") for more details.

POS Error Shown: No

## Configure Set Check Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Supported Tenders**, Check needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either **Advanced Cart Options Layout** or **Cart Options Layout**.

POS Error Shown: Not Always

## Configure Set Miscellaneous Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Supported Tenders**, Miscellaneous needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either **Advanced Cart Options Layout** or **Cart Options Layout**.

POS Error Shown: Not Always

## Configure Set Reward Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Supported Tenders**, Reward Card needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either **Advanced Cart Options Layout** or **Cart Options Layout**.

POS Error Shown: Not Always

## Configure Set Store Credit Tender Deep Link

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Supported Tenders**, Store Credit needs to be configured.
4. Back in CMS, go to **Apps** | **Store** | **{your app config}**.
5. Edit your app config.
6. Go to **Modules** | **Cart**.
7. Configure either **Advanced Cart Options Layout** or **Cart Options Layout**.

POS Error Shown: Not Always

### Set Transaction Discount Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Void Cart Before Tendering Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Sales Attribution Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Loyalty Lookup Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Loyalty Reward Tender Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Show Redeemable Rewards Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout, Cart Options Layout, or Clienteling Profile Layout (Modules > Clienteling).

POS Error Shown: No

### Configure Start Standalone Transaction Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Override Tax Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **POS**
4. Under Discounts & Overrides, enable the Tax Override flag.

POS Error Shown: No

### Configure Tax Exempt Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure either Advanced Cart Options Layout or Cart Options Layout.

POS Error Shown: No

### Configure Advanced Cart Options Layout Deep Link

1. In CMS, go to **Apps** | **Store** | **{your app config}.**.
2. Edit your app config.
3. Go to **Modules** | **Cart**.
4. Configure Advanced Cart Options Layout.

POS Error Shown: No