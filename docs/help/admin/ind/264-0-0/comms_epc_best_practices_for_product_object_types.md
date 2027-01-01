---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbabca84769890277226a95f49e9bfad595afcb6e750b289c4e629a2025e39e5
title: EPC Best Practices for Product Object Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_epc_best_practices_for_product_object_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_epc_best_practices_for_product_object_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835fca75bf18ed3b3c44ec2cdd5554554dab332ed9fa87c33c3ee406b24850d5
description: Salesforce recommends creating a base object type for each layer of your SID model (Offer Specs, Product Specs, Service Specs and Resources Specs) during initial setup. These are essentially your product catalog’s “primordial objects” from which all other products descend.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EPC Best Practices for Product Object Types

Salesforce recommends creating a base object type for each layer of your SID model (Offer Specs, Product Specs, Service Specs and Resources Specs) during initial setup. These are essentially your product catalog’s “primordial objects” from which all other products descend.

Assign all of the fields in the product catalog to the base product object type, and then you can create object subtypes for all the product classes and products in your catalog. They will then inherit the base product’s layout, fields, and any attributes.

The base object type layouts must be created manually. All the object subtypes inherit the layout when they are created.

At this time, to ensure data integrity, it is not recommended to change the object type hierarchy after it has been defined by changing parent object type for a child. Instead, delete the child object type and recreate it under the new parent.