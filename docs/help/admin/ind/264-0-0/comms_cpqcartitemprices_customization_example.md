---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ac0ee06ec27534676d0f002d78ebe4f0d2481f80b8007e8468b62a45136649
title: cpqCartItemPrices Customization Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpqcartitemprices_customization_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpqcartitemprices_customization_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c28fa4593ed2d1a3c092bd4114af4bfb79755d5d43feef6a9906c66ee1bf2ab6
description: "The cpqCartItemPrices card is responsible to render root product prices. This card has two states: show root items prices and show Line item prices. In this example, a customer doesn’t want to show the usage pricing for the product and wants to change the field value of One time total to One time charge."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpqCartItemPrices Customization Example

The cpqCartItemPrices card is responsible to render root product prices. This card has two states: show root items prices and show Line item prices. In this example, a customer doesn’t want to show the usage pricing for the product and wants to change the field value of One time total to One time charge.

State rendering would be decided based on the product value being passed as an attribute from parent component.

1. In the OmniStudio FlexCards app, open and clone the cpqCartItemPrices card.
2. Click the usage pricing field to delete.
3. To remove the usage pricing, click on the bin icon.
    
    The usage pricing field no longer shows in the Cart.
    
    ![The usage pricing field no longer shows in the Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_custom_cpqcartitemprices_delete_field.png)
4. To change the field value of an existing element, select the element to change.
5. In the Field Properties tab, change the output field value to the merge field you want to display.
    
    The field refers to the data fields returned from the data source. These merge fields are linked to FlexCard elements to display data. For example, to show Name field in a textbox element, drag and drop a Text element to the canvas and give value as {Name}.
    
    ![Update field properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_custom_cpqcartitemprices_change_field.png)

Related Information:

- [Examples of LWC Customizations for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_examples_of_lwc_customizations_for_industries_cpq.htm&language=en_US)
- [Trailhead: FlexCard Designer](https://trailhead.salesforce.com/content/learn/modules/omnistudio-flexcards/explore-the-flexcard-designer)