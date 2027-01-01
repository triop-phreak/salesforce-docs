---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec9db6474ac9b180cec9e8eb04af75474b611e832d4683060dc54f80776c86b
title: Set up Payment Gateway Settings in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_config_card_payment_settings_rt.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_card_payment_settings_rt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0faf71281409e6ef98588d6b819f32634c750200cb4c91d53cec6ecef86032f7
description: Configure gift card settings for Adyen and Verifone payment gateways so customers can use gift cards at your store. Enable gift cards, select a provider and SKU, and enter a cash-out configuration within Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Set up Payment Gateway Settings in Point of Sale CMS

Configure gift card settings for Adyen and Verifone payment gateways so customers can use gift cards at your store. Enable gift cards, select a provider and SKU, and enter a cash-out configuration within Point of Sale CMS.

## Set the Payment Gatway

1. Go to **Integrations > Payment Gateways**.
2. Create or edit a payment gateway (Adyen or Verifone).
3. Go to **Gift Card Settings**.
4. Turn on **Enable Gift Card**, which will expose additional settings in this section.
5. Enable or disable **Expiry Date Input Field**. See [Expiry Date Input Field](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_card_payment_settings_rt.htm&release=264.0.0&type=5) next for more details. This switch is only supported for Adyen terminals; for Verifone. It is recommended to turn off it.
6. Select a Gift Card Provider.
7. Select a Gift Card SKU. See [Create a Gift Card Product](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_card_payment_settings_rt.htm&release=264.0.0&type=5) to learn how to create a gift card SKU/product.
8. Enter a Cash Out Configuration. See[Cash Out Config](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_card_payment_settings_rt.htm&release=264.0.0&type=5) to learn more details of this setting.![The Gift Card Settings section with Gift Card Provider, Gift Card SKU, and Cash Out Configuration set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_gift_card_settings.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important

Don't add "**Gift Card Integration**" in **CMS > Integrations > Gift Cards**. If this is configured, gift cards via the payment terminal won't function as expected. You see this error on the POS app if trying to purchase a gift card:![An error in the POS app indicating that a gift card is already in use or not valid.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_gift_card_integration_error.png)

## Create a Gift Card Product

For gift card purchases in the POS app, the gift card SKU or product needs to be entered into the POS system using either of the next options:

- **Product Feed**: Add a gift card to the product feed. Important: Make sure to add its productClass with the value of GiftCard. Refer to [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.") for more information.
- **Create a gift card in CMS**: refer to _Create a Gift Card Product_ in [Gift Card Support in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&release=264.0.0&type=5 "Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option.").
- **Gift card cash out**: To support gift card cash out, the GiftCard product class must be configured as returnable. Refer to Checkout Toggles in [Set Up Non-Merchandise SKUs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_non_merchandise_sku.htm&release=264.0.0&type=5 "POS enables you to configure non-merchandise SKUs, such as postage stamps and gift certificates, to meet your business needs. You can also configure the checkout rules that apply to these items. Control if these items are discountable or taxable, and set other rules.") for more information.

## Expiry Date Input Field

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This is only supported for Adyen terminals. For Verifone, it is recommended to turn off this setting.

If the gift card provider sets the bin range for you correctly, you can enter the expiry date. The setting, **Enable Expiry Date Input Field**, will toggle whether the UI will show an input field for the expiry date and send that value to the terminal.

The screenshot shows how a check balance gift card entry form looks without an expiry date field: ![Checking the balance of a gift card in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_expiry_date_input.png)

## Cash Out Configuration

This configuration is used to determine the threshold to redeem cash with a gift card.

- Default Cash Redemption Threshold: Dollar amount specified for the cash redemption
- State-Specific Cash Redemption Thresholds: cash redemption limits for specific states. Select **\+ ADD** to add the states.

In California, customers can use their gift card as cash if the gift card is less than or equal to $15. In the state of Texas, customers can redeem their gift card as cash if the gift card is less than or equal to $25. For all other states, the threshold is $10, because it was set as the default. ![Add a threshold for users to redeem cash on a gift card, by US state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_cash_out_config.png)

In the above example, in the state of California, customers can redeem their gift card as cash when the gift card is less than or equal to $15. In the state of Texas, customers can redeem their gift card as cash when the gift card is less than or equal to $25. For all other states, the threshold is $10 since it was set as the default.

## Configure a Gift Card Deep Link for a Layout

1. In CMS, go to **Apps > All**.
2. Edit your selected app config.
3. Go to **Modules > Peripherals**.
4. Under **Default Card Reader**, select **VerifoneAdyen**.
5. Save your changes and go back to your app config.
6. While in editing layout mode, create a layout or use a preexisting one.
7. Select a cell.
8. Add the next deep link(s) for the specific use case:

 
| Use Case | CMS Deep Links |
| --- | --- |
| Gift Card as tender | Deep Link > Cart Options > Set Gift Card Tender |
| Purchase Gift Card | Deep Link > Products > Gift Card > Purchase a Gift Card |
| Add Value to Card | Deep Link > Products > Gift Card > Add to a gift card |
| Cash Out a Gift Card | Deep Link > Products > Gift Card > Cash out a gift card |
| Check gift card balance | Deep Link > Products > Gift Card > Check gift card balance |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important

It's recommended that these deep links are only configured as a cell in the cart options or advanced cart options layout.

## Add Gift Card as Tender

1. Go to **CMS > Store Management > Store Setting**.
2. Go to **Payment > Advanced > Supported Tenders** or search for **Supported Tenders**.
3. Make sure **GiftCard** is one of the supported tenders.
4. Select **Save**.![The Supported Tenders option configured with GiftCard as a method.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_gift_card_tender.png)