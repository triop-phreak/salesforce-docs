---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88da6a28b74161d35db89a184a8e03e49dfc7c8144153d8de887d5bc94fff0a
title: Request Tap To Pay Entitlement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_tap_to_pay_entitlement.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tap_to_pay_entitlement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299ac32d213ccd00a213768dd786b21f047eb5f60114c47fae1204eb49a15be0
description: Configure Tap to Pay on iPhone for your custom apps. Request an entitlement from Apple to use iPhones as payment terminals with the Point of Sale Platform.
products:
  - Commerce
release: "264"
---
# Request Tap To Pay Entitlement

Configure Tap to Pay on iPhone for your custom apps. Request an entitlement from Apple to use iPhones as payment terminals with the Point of Sale Platform.

For customers who use IPAs from their individual Enterprise developer accounts, they will need to do these two steps:

- Request Entitlement for the App Store entry for their IPA
- Get the IPA certified by Apple (This will be done by Point of Sale)

## Request Entitlement

Get an Entitlement from Apple for Tap To Pay on iPhone

Before you request, make sure you have an Organization-level Apple Developer account and you have the Account Holder role for that account.

[Fill out the form](https://idmsa.apple.com/IDMSWebAuth/signin.html?path=%2Fcontact%2Frequest%2Ftap-to-pay-on-iphone%2F&appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&rv=0) to get the entitlement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: For the question about PSP, the answer currently is Adyen. This changes after we validate Tap To Pay support by other payment terminals.

You’ll receive an email from Apple with the subject Re: Request Access to the ProximityReader APIs shortly after that. This email will contain a Follow-up ID. Forward this to your SalesForce Customer Support contact.

After you receive the entitlement to support Tap to Pay on iPhone, follow Apple's instructions to configure your Xcode project to use it. Just follow the [Add Tap to Pay on iPhone capability to your App ID and Import the new provisioning profile](https://developer.apple.com/documentation/passkit_and_wallet/adding_tap_to_pay_on_iphone_to_your_app) sections. The Add an entitlements file step is taken care of by the POS app.

After the new profiles are available, the POS app will be bundled with the new Tap to Pay functionality.