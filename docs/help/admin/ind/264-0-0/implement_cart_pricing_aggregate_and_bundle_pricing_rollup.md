---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c55364b6d54f9c7e3d23d096aef42d5e81b09a14df23c69b97adbe673f7403
title: Implement Cart Pricing Aggregate and Bundle Pricing Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_cart_pricing_aggregate_and_bundle_pricing_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_cart_pricing_aggregate_and_bundle_pricing_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bcccb0868ce5ed538eee7b6787289177e4857c446d9502d826a38f67c3aed97
description: The Aggregate Price element calculates the aggregate price of a group of products. You can define aggregation at multiple layers, and the pricing element calculates the total pricing at the configured levels. You can also override the pricing output of a variable by setting a new condition by using the Write Back condition.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implement Cart Pricing Aggregate and Bundle Pricing Rollup

The Aggregate Price element calculates the aggregate price of a group of products. You can define aggregation at multiple layers, and the pricing element calculates the total pricing at the configured levels. You can also override the pricing output of a variable by setting a new condition by using the Write Back condition.

Use the Aggregate Price element to group a product, such as mobile phones, by its product selling model. You can generate the aggregate price of mobile phones whose selling model is a monthly payment. To override the monthly price of a mobile phone to a specific amount, use the Write Back condition.

You can also select Roll Up Price. With this option, you'll calculate the price of a group of products. First, the element determines the price of each child product. Then, it adds the total to a parent product.

After the Price List element, add two pricing elements of type Aggregate Price. For more information on the Aggregate Price element, see [Aggregate Price](https://help.salesforce.com/s/articleView?id=ind.pricing_aggregate_price.htm&type=5&language=en_US).

1. Open the previously created pricing procedure.
2. Click Add elements icon, and select the Aggregate Price element from the list.
3. In the Lookup Table Details field, search for and select your custom Aggregate Price.
4. Map all your variables with the context tags.
5. Save and activate the pricing procedure.
    
    Example: Cart Pricing Aggregate
    
    ![Cart Pricing Aggregate 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Cart_Pricing_Aggregate1.png)
    
    ![Cart Pricing Aggregate 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Cart_Pricing_Aggregate_2.png)
    
    Example: Bundle Pricing Rollup
    
    ![Bundle Pricing Rollup 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/rollup.png)
    
    ![Bundle Pricing Rollup 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/rollup2.png)