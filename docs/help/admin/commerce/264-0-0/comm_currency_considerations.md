---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fdcc8153b2eafba56e8c5b459fef388e921138f3c386f3b3e448abc820953e2
title: Support Multiple Currencies in a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_currency_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8762bf418a3e193e16b84f4b5fbe8657f12e2f162c36740e7523c1a9680d3b42
description: To support international customers, provide multiple currencies in your B2B store. By default, a store supports only the currency listed as the currency locale on your Company Information page, unless you turn on multiple currencies. The currency settings apply to all stores in your org.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Support Multiple Currencies in a Commerce Store

To support international customers, provide multiple currencies in your B2B store. By default, a store supports only the currency listed as the currency locale on your Company Information page, unless you turn on multiple currencies. The currency settings apply to all stores in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter and then select **Company Information**.
3. Click **Edit**.
4. Under Currency Settings, select **Activate Multiple Currencies**.
5. Save your changes.
6. From Setup, in the Quick Find box, enter and then select **Manage Currencies**.
7. For the best price book experience, disable **Parenthetical Currency Conversion**.
8. In the Active Currencies section, click **New**.
9. Set the currency type and conversion rate.
    
    B2B stores use a currency conversion service rather than the conversion rate field. However, you must enter something in this field.
10. Set the number of decimal places.
    
    B2B stores support three or more decimal places in the price of a product, but round to two decimal places in the line item, cart, and order totals. For example, you price a product at $15.759. If a customer adds five items to the cart, the total is $78.795, but the amount that is shown in the cart and order details is $78.80.
11. Save your changes.

#### See Also

- [Configure Salesforce for Global Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_config_org_for_international.htm&release=264.0.0&type=5 "Make sure that your language, translation, and currency settings support B2B Commerce stores around the world.")
- [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5&language=en_US)
- [Configure Language, Ship-To Countries, and Currencies for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2b_store.htm&release=264.0.0&type=5 "Configure your B2B store for international customers by specifying the languages, shipping countries, and currencies that you support. Buyers can then see the pricing and shipping options based on their location and account.")
- [Configure Language, Ship-To Countries, and Currencies for a D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2c_store.htm&release=264.0.0&type=5 "Specify the language, ship-to countries, and currency settings for a D2C store.")