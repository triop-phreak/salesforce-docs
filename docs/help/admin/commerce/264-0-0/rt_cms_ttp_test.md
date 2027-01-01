---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afce0ea9ef782a6767416e04be9b3a2dda4813455757eb16c9473152c9e59719
title: Testing Tap to Pay in Non-production Environments with the POS Beta App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_ttp_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_ttp_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e573e56d903b23d2ac125389df39b067deb27912e68064e06f07cf4e7db3726
description: Starting with POS version 11.6.1, tap to pay testing requires a separate app in Adyen terminals. Previously, you could test tap to pay transactions in both production and non-production environments using a single app. Adyen’s SDK changes in POS v3.11.0 split environments into AdyenPOSLive for live environments and Adyen POSTEST for test environments. Install the POS app beta app to test Adyen’s tap to pay functionality in a non-production environment.
products:
  - Commerce
release: "264"
---
# Testing Tap to Pay in Non-production Environments with the POS Beta App

Starting with POS version 11.6.1, tap to pay testing requires a separate app in Adyen terminals. Previously, you could test tap to pay transactions in both production and non-production environments using a single app. Adyen’s SDK changes in POS v3.11.0 split environments into AdyenPOSLive for live environments and Adyen POSTEST for test environments. Install the POS app beta app to test Adyen’s tap to pay functionality in a non-production environment.

- POS app build: 11.6.1
- Contact your Customer Success Manager to get access to the POS beta app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Use the POS beta app to test only tap to pay transactions in non-production environments. To test features other than tap-to-pay, continue to use the POS app available on TestFlight. You can install and use both the POS app and the POS beta app on the same device. If you have TestFlight installed and automatic updates enabled, the POS beta app updates automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note To ensure uninterrupted payments, keep the Mobile SDK up to date. As part of Adyen's security policy, each Mobile SDK version expires six months after release. When an iOS Mobile SDK version expires, that version no longer supports card reader PIN transactions. Only tap to pay on the iPhone and card reader transactions without PIN remain available. Make sure to stay informed about [Mobile SDK version changes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configure_cms_roles.htm&language=en_US).

Starting with build 11.6.1, to test tap to pay in non-production environments , use the PS POS beta app. For production environments, you can use the PS POS app, built with the LIVE SDK binary, to perform tap to pay transactions.

This table describes which environments support tap to pay transactions.

   
| App name | app version | pos environment | tap to pay support |
| --- | --- | --- | --- |
| PS POS | < 11.6.1 | Production | Yes |
| PS POS | < 11.6.1 | Non-production | Yes |
| PS POS | \>= 11.6.1 | Production | Yes |
| PS POS | \>= 11.6.1 | Non-production | No |
| PS POS Beta | \>= 11.6.1 | Production | No |
| PS POS Beta | \>= 11.6.1 | Non-production | Yes |

1. Request access to the POS beta app.
    
    Send your Apple ID email address (the one used for TestFlight) to your Customer Success Manager. Your CSM adds your email address to the tap to pay beta group so you can receive an email invitation.
2. Install the beta app.
    1. Install the TestFlight app from your devices App store.
    2. Open the TestFlight invitation email and tap **Accept**.
    3. Install the PS POS beta app from TestFlight.
    4. Open the beta app.