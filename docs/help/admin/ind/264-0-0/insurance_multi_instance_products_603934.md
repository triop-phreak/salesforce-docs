---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 738d209882eb594bdbdf92b3b952f8ad26e7b43925eab643e134ba074a49c836
title: Multi-Instance Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_instance_products_603934.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_instance_products_603934.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d0ccafcec0b6dadf00c9b9f8891acf06f550fc50fcaa59f80b3357e1f369826
description: A multi-instance insurance product model describes an insurance product that can have more than one instance of its insured items (or insured parties). Each insured item (or insured party) can also have its own set of coverage selections and attribute values.
products:
  - Insurance
release: "264"
---
# Multi-Instance Products

A multi-instance insurance product model describes an insurance product that can have more than one instance of its insured items (or insured parties). Each insured item (or insured party) can also have its own set of coverage selections and attribute values.

For example, an auto insurance product model has Vehicle as an insured item spec and Driver as an insured party spec. At runtime, a quote or a policy can have multiple instances of both insured party and insured item--that is, multiple vehicles and multiple drivers.

Multi-instance single root insurance products can include multiple instances of one insured item per quote and per policy. An example of a multi-instance insurance product is a homeowner's product with child coverages associated to the Home insured item.

![Illustrates a multi-instance product model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/multi_instance_product_modeling.png)

In a simple multi-instance product model, you associate an insured item spec or insured party spec to the root product spec.

You can then associate coverage specs to the root product spec and the insured item or insured product spec.

In this example homeowners insurance product, the coverages are all attached directly to the root product spec:

![An example of a multi-instance homeowner product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/multi_instance_homeowners_example.png)

To change that, you can associate a **Parent Insured Item** in the dropdown.

## Multi-Instance with Grandchild Insured Items

Multi-instance products with grandchildren have a hierarchical structure that can work in several ways:

- Root Product
    
    - Coverages
    - Insured Item
        
        - Insured Item
- Root Product
    
    - Insured Item
        
        - Coverages
        - Insured Item
- Root Product
    
    - Coverages
    - Insured Item
        
        - Coverages
        - Insured Item
- Root Product
    
    - Insured Item
        
        - Insured Item
    - Insured Item
    - Insured Item
    - ...(more insured items at the same level)
- Root Product
    
    - Coverages
    - Insured Item
        
        - Coverages
        - Insured Item
    - Insured Item

You can substitute insured parties for insured items in any of these structures, but Vlocity treats the data for insured parties a bit differently. We'll look at grandchild insured parties in the next section.

Here's an example of a multi-instance with grandchildren structure:

![Illustrates a multi-instance product with grandchild coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_5.png)

Here's how the insured item and grandchild insured item are set up on the root product spec:

![Insured item and grandchild insured item on Insured Items tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/grandchild_insured_item_root_product_spec.png)

When a multi-instance product gets quoted and sold as policy, the structure of the root product and insured items looks like this:

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/multi_instance_prodict_sold_as_policy.png)

## Multi-Instance with Grandchild Insured Parties

Vlocity handles grandchild insured parties (people) differently than it handles grandchild insured items.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/grandchild_insured_parties_structure.png)

The way the insured item spec and grandchild insured party spec are set up is the same as for a grandchild insured item spec.

Here's what a multi-instance with insured item and grandchild insured party structure can look like when it is quoted and sold as a policy:

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/grandchild_insured_party_sold_as_policy.png)

So what's different about a multi-instance product model with a grandchild insured party? It's the way the insured party data is stored once a policy is created.

In policy data, insured parties get stored as Held Party Relationships. This lets Vlocity store the insured party data only once while maintaining a multiple instance structure.

## Instance Model Guardrails

Keep these things in mind when you plan products:

- We do support associating coverages to a root product and to a single first-level insured item on the same root product.
- We don't support associating coverages to more than one insured item or insured party in a product model.