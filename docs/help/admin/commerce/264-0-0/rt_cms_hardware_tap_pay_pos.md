---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c45a4d9f976aad09c08b95e09996fccd1a6a5645fcd8efdb8e9a07a88b1c914e
title: Configure Tap to Pay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_tap_pay_pos.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tap_pay_pos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8775ed563f5d32f1393d9e19d4449e5cac3520916f38eb7b3f562c5851dae00
description: Turn on Tap to Pay in Point of Sale for a register in Store Management and configure the Adyen URL in Payment Gateways.
products:
  - Commerce
release: "264"
---
# Configure Tap to Pay

Turn on Tap to Pay in Point of Sale for a register in Store Management and configure the Adyen URL in Payment Gateways.

## Register

To turn on Tap to Pay for a specific register:

1. In Point of Sale CMS, go to **Store Management > Registers**.
2. Select a store from the dropdown menu.
3. Edit a register by selecting the pencil icon to the right of it.
4. Go to **Card Reader**.
5. Turn on the "**Tap to Pay**" flag.

## Payment Gateway Setting

Next, you'll need to configure the Adyen URL.

1. In Point of Sale CMS, go to **Integrations > Payment Gateways**.
2. Select **Create** in the upper right.
3. Under Payment Gateway, select "Adyen".
4. Go to **Tap to Pay Settings**.
5. Enter the endpoint used to create a payment session for the POS app.

## Switching Between Tap to Pay and a Terminal

Registers configured to use Tap to Pay can process credit card payments using both Tap to Pay and a connected terminal. The default selection is Tap to Pay, and associates can switch to a terminal in Device Manager.

You can set a deep link in the Cart Options layout to let associates easily change items during checkout without having to go back to the Device Manager.

1. In CMS, go to your **Cart Options Layout** and edit it.
2. In the deep link picker, go to **Cart Options > Switch Payment Hardware**.
3. Add the **Switch Payment Hardware** deep link to the cart layout.
4. Set and save your changes.

## Configure Tap to Pay - Set Up Ayden Portal

Prepare the Ayden portal for use with the Point of Sale (POS) app.

Set this configuration:

```
TFM setting -> appleTapToPay.enable
TFM setting -> appleTapToPay. terminalProfileId
TFM setting -> appleTapToPay. merchantDisplayName
POS WebService User -> Client Key
```

### TFM Settings

Contact Adyen POM for configuring the TFM on Adyen Console.

### Generating a Client Key

1. Go to **Developers > API Credentials**. .
2. Select the Web service user associate with the POS.
3. Scroll down to **Client Settings** section.
4. If **Client Key** field is empty, select **Generate client key**.
5. Select **Save Changes**.

### Currency Settings

All accepted currencies across regions (for example USD, EUR, and so on) are configured at the merchant level.

## Configure Tap to Pay - Set Up Apple Business Manager

Accept Apple's terms and conditions to use Tap to Pay in the Point of Sale (POS) app.

For merchants that use Apple IDs on their registers, the register user must accept the terms and conditions directly on the iPhone.

For merchants that don't use Apple IDs on their registers (and use an MDM instead), the merchant must accept the terms and conditions directly in the Apple Business Manager. ![Apple's Terms and Conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_apple_terms_conditions.png)