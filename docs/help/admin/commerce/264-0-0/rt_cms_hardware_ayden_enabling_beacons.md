---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421a4e3e4017e8a0f74d3f2494e0196fbd14120405f7a880be1206f8a585aa1d
title: Adyen - Enabling Beacons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_ayden_enabling_beacons.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_enabling_beacons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6e61237ef699b0a87656b001a568c932ac32e442831df34d0572efecc9a400
description: Beacon functionality in Adyen Terminal allows it to broadcast its presence to nearby Bluetooth devices. We use beacons in the Adyen terminals to locate them from the Point of Sale Point of Sale (POS) app and connect them to the one to carry out the particular transaction.
products:
  - Commerce
release: "264"
---
# Adyen - Enabling Beacons

Beacon functionality in Adyen Terminal allows it to broadcast its presence to nearby Bluetooth devices. We use beacons in the Adyen terminals to locate them from the Point of Sale Point of Sale (POS) app and connect them to the one to carry out the particular transaction.

## Scope and Use Cases

Currently, Point of Sale supports all types of Adyen devices. For the purposes of this document, we've identified three classes:

- Legacy, Adyen SDK only
- Terminals with support terminal API
- Terminals with support for beacons and terminal API

The following use cases are covered in the scope:

- The primary use case is a store associate can bind with beacon technology just before checkout (No sleeve iPod/iPad connecting with P400)
- Legacy use case is a store associate to complete payment with a cradled iPod to an e315 using SDK connectivity only.
- For terminals that don’t support beacons or the beacons are turned off, this use case allows store relate to bind to the reader by scanning the terminal's QR code
- The last use case is to change to the terminal using beacons while the iPod is still in the e315 sleeve, but the SDK has lost the connection to it. This use case is a bit error prone and requires proper training of store associates.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important As of 2022, Adyen doesn’t support the e315 device.

## Enable Beacons in Adyen Console

- Log into Adyen Console, select **Point of Sale**, and select **Global Properties**:![Global properties in the Point of Sale section of the Ayden console.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_beacons_global.png)
- Enable Beacons At Merchant Level (Global)![Turning on beacons at the merchant level in the Ayden Console.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_beacons_merchant_level.png)
- Turn on Beacons At Terminal Level![Turning on the beacons for POS at the Terminal Level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_beacons_terminal_ayden.png)
- Save the changes in the configuration

## Update the Configuration on the Terminal

- Enter 9 and “O”
- Enter the admin key for the terminal (Point of Sale Adyen TEST account - 3012)
- Select **Config**
- Select **Update**

## Configure UUID in CMS for Adyen Beacons

Configure the UUID as the beacon ID in the payment gateway configuration![Set the UUID as the BeaconID in the payment gateway.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_beacon_uuid.png)

## App UI

The Point of Sale platform supports SDK and terminal API methods to connect to the Adyen terminals. Legacy terminals like the e315 are only supported in SDK mode. We've added enhancements to address this limitation to support legacy and new terminals.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important As of 2022, Adyen doesn’t support the e315 device.

## Without Beacons

If beacons aren't configured, the platform uses CMS-level settings to turn on terminal API usage for certain registers. Register configuration is required for this step.

We have also enhanced to support dynamic switching between the SDK and terminal API.

## With Beacons

App identifies the nearby available beacon enabled terminals if the user chooses card payment and Places Order in the **Checkout** screen.

## iPad Screens

![The Ayden Beacons connecting woth the Aydent Terminal on an iPad](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_terminal_ipad_screen.png)

## Configuring Registers with Adyen terminal API

The complete configuration of registers is covered in a [separate article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_point_of_sale_registers.htm&release=264.0.0&type=5 "Configuring Point of Sale (POS) registers lets you track devices that run the Retail Cloud store app.").