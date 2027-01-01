---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b446c031e4eec1ae07c9f54689d196c6e01c8aee7c46ffe0fccd1c0d674f89c
title: Mapping Rules for Order Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mapping_rules_for_order_decomposition_230302.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_rules_for_order_decomposition_230302.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8030657a522e12b603f7b564775f2f61c50f89424f366d9fd124a610641fb421
description: Mapping Rules provide a way to pass the attributes of your commercial products and services, such as phone numbers, mobile features, line equipment, upload speed, and download speed, to technical products for later consumption by fulfillment systems.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Mapping Rules for Order Decomposition

Mapping Rules provide a way to pass the attributes of your commercial products and services, such as phone numbers, mobile features, line equipment, upload speed, and download speed, to technical products for later consumption by fulfillment systems.

After you have configured a decomposition relationship that associates a commercial product (an offer) with a technical product, you can define mapping rules that map fields or attributes in an offer to the technical product.

Mapping rules are invoked at order decomposition and used to create fulfillment requests. Mapping rules define the information passed from the source product to the destination product, and thereby to downstream systems. The source product data can be a field or an attribute, but the destination product data must be stored as an attribute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Mapping rules defined in decomposition relationships are not executed if the source order line is being disconnected.

To define mapping rules, you must specify:

- **Mapping type**: ad-verbatim | List | Static
- **Mapping Source**: Where are the values coming from? You can choose Source Product or Related Product. If you've configured a product to rely on another, then those pr
- **Source field**: Name of the actual field or attribute of the source product
- **Destination attribute**: Name of the attribute in the destination technical product .

Once the mapping rules are defined, a JSON blob is created that displays the mapping data. You can edit the mapping rules in the **Decomposition Relationship Detail** page, using the **Mapping Rules** section, or in the **Technical section**, using the JSON blob.

You can also copy the JSON blob to reuse it in a different decomposition relationship.

**Mapping Rules**

![The Decomposition Relationship Detail page, with mapping rules highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ltn_mappingrules.png)

- **[Types of Mapping Rules](https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_mapping_rules_230334.htm&release=264.0.0&type=5)**  
    When configuring mapping rules for a decomposition relationship, you must select a mapping type that defines how data from a source product attribute or field maps to a corresponding destination product attribute.
- **[How Mapping Works When a Commercial Product Relies on another](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_mapping_between_items_that_rely_on_each_other.htm&release=264.0.0&type=5)**  
    When a commercial product relies on another, you can map attribute and field values from both products to the technical product during decomposition.
- **[Configure Mapping with a Relies On Relationship](https://help.salesforce.com/s/articleView?id=ind.configure_mapping_with_a_relies_on_relationship.htm&release=264.0.0&type=5)**  
    If a commercial product relies on another, you can use the Related Product option to map attributes from that relied on product to a technical product.