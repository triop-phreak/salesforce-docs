---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b3022e6f4e634c78d16bd50a235149647ebb8a45a99f53f744721d513159a4
title: Loyalty Pricing for Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_loyalty_pricing_for_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_loyalty_pricing_for_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfcf1d2d4ae30e06890a8fa80ecfc7405fd167603a38ca3f42f84e08396904bb
description: Customers can define loyalty credits as a form of payment for products. Loyalty credits enable customers to use points or other customer loyalty awards to purchase products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Loyalty Pricing for Industries CPQ

Customers can define loyalty credits as a form of payment for products. Loyalty credits enable customers to use points or other customer loyalty awards to purchase products.

![Loyalty credits enable customers to use points or other customer loyalty awards to purchase products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/pricingloyaltycart.png)

These features are available after you enable loyalty pricing:

- The One Time Loyalty pricing variable to set the one-time price type
- Pricing variables with pricing variable bindings to ensure the correct calculation of each line item in the cart
- Additional columns for Industries Cart to display the one-time loyalty price and one-time loyalty total for each line item
- The loyalty points total on the cart's total bar

Before you can create a price list entry for a product using loyalty points, you must create pricing elements that use the One Time Loyalty pricing variable and the specific amounts you need in loyalty points. See [Create Pricing Elements for Loyalty Point Charges](https://help.salesforce.com/s/articleView?id=ind.comms_create_pricing_elements_for_loyalty_point_charges.htm&release=264.0.0&type=5 "When you create price list entries for products that have charges in loyalty points, you must have existing pricing elements that contain those charges.").

You can manage loyalty points in the Industries CPQ Cart. For example, if a product is priced with a currency charge and a loyalty points charge, you can determine which payment type to use in the cart. See [Manage Loyalty Pricing in the Cart](https://help.salesforce.com/s/articleView?id=ind.comms_manage_loyalty_pricing_in_the_cart.htm&release=264.0.0&type=5 "When a product with a one-time charge has a price assigned in both currency and loyalty points, both pricing types appear in the products list of the cart. You can select the payment choice and change a line item's payment type.").

- **[Enable Loyalty Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_enable_loyalty_pricing.htm&release=264.0.0&type=5)**  
    Customers can define loyalty credits as a form of payment for products. Loyalty credits enable customers to use points or other customer loyalty awards to purchase products.
- **[Manage Loyalty Pricing in the Cart](https://help.salesforce.com/s/articleView?id=ind.comms_manage_loyalty_pricing_in_the_cart.htm&release=264.0.0&type=5)**  
    When a product with a one-time charge has a price assigned in both currency and loyalty points, both pricing types appear in the products list of the cart. You can select the payment choice and change a line item's payment type.
- **[Create Pricing Elements for Loyalty Point Charges](https://help.salesforce.com/s/articleView?id=ind.comms_create_pricing_elements_for_loyalty_point_charges.htm&release=264.0.0&type=5)**  
    When you create price list entries for products that have charges in loyalty points, you must have existing pricing elements that contain those charges.