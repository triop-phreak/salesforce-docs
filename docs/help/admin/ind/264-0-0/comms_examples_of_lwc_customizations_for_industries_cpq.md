---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfb4897845ca4c0151bda54fecf5bdf0453cb69cd9e2698fceb288886d9547fd
title: Examples of LWC Customizations for Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_examples_of_lwc_customizations_for_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_examples_of_lwc_customizations_for_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa71aa9ccde1f0cb4ac7394d0c45ba1e99fe1ef9baa0a9ddefc66cca09ada4f9
description: One important component of Industries CPQ in LWC is the Cart component which displays all the items in the cart. By default, the Cart shows the Name, Product Version, Quantity, Prices and Menu actions for each product or line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Examples of LWC Customizations for Industries CPQ

One important component of Industries CPQ in LWC is the Cart component which displays all the items in the cart. By default, the Cart shows the Name, Product Version, Quantity, Prices and Menu actions for each product or line items.

These Cart components are developed with FlexCards and are easily customized. To show how to customize them, each component has an example with details of how and why it's customized.

- [cpqCartFlexTable](https://help.salesforce.com/s/articleView?id=ind.comms_cpqcartflextable_customization_example.htm&release=264.0.0&type=5 "The cpqCartFlexTable card is the parent component for all Industries CPQ in LWC cart components. This card renders the cart root products and their line items. In this example, a customer wants to change the styling of the product name and to add an additional input field with the product name.")
- [cpqCartItemPrices](https://help.salesforce.com/s/articleView?id=ind.comms_cpqcartitemprices_customization_example.htm&release=264.0.0&type=5 "The cpqCartItemPrices card is responsible to render root product prices. This card has two states: show root items prices and show Line item prices. In this example, a customer doesn’t want to show the usage pricing for the product and wants to change the field value of One time total to One time charge.")

## Related Information

- [Explore the FlexCard Designer](https://trailhead.salesforce.com/content/learn/modules/omnistudio-flexcards/explore-the-flexcard-designer)

- **[cpqCartFlexTable Customization Example](https://help.salesforce.com/s/articleView?id=ind.comms_cpqcartflextable_customization_example.htm&release=264.0.0&type=5)**  
    The cpqCartFlexTable card is the parent component for all Industries CPQ in LWC cart components. This card renders the cart root products and their line items. In this example, a customer wants to change the styling of the product name and to add an additional input field with the product name.
- **[cpqCartItemPrices Customization Example](https://help.salesforce.com/s/articleView?id=ind.comms_cpqcartitemprices_customization_example.htm&release=264.0.0&type=5)**  
    The cpqCartItemPrices card is responsible to render root product prices. This card has two states: show root items prices and show Line item prices. In this example, a customer doesn’t want to show the usage pricing for the product and wants to change the field value of One time total to One time charge.
- **[Add Custom Fields to the CPQ Cart FlexTable](https://help.salesforce.com/s/articleView?id=ind.comms_add_custom_fields_to_the_cpq_cart_flextable.htm&release=264.0.0&type=5)**  
    Extend the CPQ cart to display custom fields by updating the cpqCartFlexTable FlexCard and configuring event listeners on the global header FlexCards for Opportunity, Quote, and Order.