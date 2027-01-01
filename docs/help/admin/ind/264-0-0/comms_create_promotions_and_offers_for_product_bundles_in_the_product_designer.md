---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95022cdd0d7fe7b3ccc394bdb90a95b6a8498f7caa3912d272415bb302a14e9e
title: Create Promotions and Offers for Product Bundles in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_promotions_and_offers_for_product_bundles_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_promotions_and_offers_for_product_bundles_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff1cc72fab4a13160825adc2c70250b1e00cb11ff06a123cbaebe1da017d084b
description: You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products. For example, you can create a promotion to give a new residential customer a reduced Unit Rate for six months.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Promotions and Offers for Product Bundles in the Product Designer

You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products. For example, you can create a promotion to give a new residential customer a reduced Unit Rate for six months.

When you define a promotion, adjustment, or override from the **Structure** tab, it’s defined within the context of the bundle for the parent product.

If you create an adjustment with a promotion in the Vlocity Product Designerand delete the promotion from the Vlocity Product Console, the promotion is deleted but not the adjustment. Instead of deleting, mark the promotion inactive if it's not required.

## Specifying Overrides

Using the Override feature, you can create:

- [A new promotion with an override](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_override.htm&release=264.0.0&type=5 "You can create an override to a promotion when you first create the promotion.")
- [An override on an existing promotion](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_existing_promotion.htm&release=264.0.0&type=5 "You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.")
- [An offer-based override](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_offer.htm&release=264.0.0&type=5 "You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.")

You can see a newly created override in two places for a product:

- In the Structure tab of the parent product, select the child product. The PRICING ADJUSTMENTS / OVERRIDES panel shows the overrides.
    
    ![Product Structure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_overrides_structure_tab_child_overrides.png)
- In the Pricing tab of the child product, the Promotions section shows the overrides and the applicable promotion.
    
    ![Pricing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_overrides_child_product_pricing_tab.png)

## Specifying Adjustments

You can create an adjustment to a bundled product in several ways:

- [A new promotion or an offer](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_adjustment.htm&release=264.0.0&type=5 "You can create an adjustment to a promotion when you first create the promotion.")
- [An adjustment on an existing promotion](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_adjustment_to_an_existing_promotion.htm&release=264.0.0&type=5 "You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.")
- [An offer-based adjustment](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_adjustment_to_an_offer.htm&release=264.0.0&type=5 "You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.")

## What's Next

[Define Pricing for Offers in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_pricing_for_offers_in_the_product_designer.htm&release=264.0.0&type=5 "You can define price and cost, create promotions and offers, and apply adjustments and overrides.")

## Related information

[Plan Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_overview_of_product_creation_in_product_designer.htm&language=en_US)

- **[Create a New Promotion with an Override](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_override.htm&release=264.0.0&type=5)**  
    You can create an override to a promotion when you first create the promotion.
- **[Add an Override to an Existing Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_existing_promotion.htm&release=264.0.0&type=5)**  
    You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
- **[Add an Override to an Offer](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_offer.htm&release=264.0.0&type=5)**  
    You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
- **[Create a New Promotion with an Adjustment](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_adjustment.htm&release=264.0.0&type=5)**  
    You can create an adjustment to a promotion when you first create the promotion.
- **[Add an Adjustment to an Existing Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_adjustment_to_an_existing_promotion.htm&release=264.0.0&type=5)**  
    You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
- **[Add an Adjustment to an Offer](https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_adjustment_to_an_offer.htm&release=264.0.0&type=5)**  
    You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
- **[Edit or Delete an Adjustment or Override](https://help.salesforce.com/s/articleView?id=ind.comms_editing_or_deleting_an_adjustment_or_override.htm&release=264.0.0&type=5)**  
    When an adjustment is deleted, it doesn’t delete the promotion because other products may be tied to it. Deleting the promotion adjustment or override entry doesn’t delete the promotion.