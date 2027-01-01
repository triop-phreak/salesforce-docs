---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbadd5097ca5f34be9c7beff379bf5415475407c01ed084d82e3f9a033238608
title: Considerations While Assigning Attributes to Product Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_considerations_while_assigning_attributes_to_product_classifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_considerations_while_assigning_attributes_to_product_classifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00813ec162ecdf0c5ca7b6d0ef2eb3fe1461bab714fd01493ac5e87a4c694c87
description: Here are a few scenarios you can run into when assigning attributes to product classifications.
products:
  - Revenue Cloud
release: "264"
---
# Considerations While Assigning Attributes to Product Classifications

Here are a few scenarios you can run into when assigning attributes to product classifications.

  
| Error | Scenario | Remediation |
| --- | --- | --- |
| We couldn’t assign the selected Attribute Categories to the Product Classification. Select a single category for attributes that are duplicated across categories. | No attributes have been assigned to the product classification so far. You’re now assigning attributes through attribute categories. The selected attribute categories have a few attributes in common. | Select one category that’s the preferred category for the common attributes and assign that category to the product classification. If the preferred category is different for multiple common attributes, resolve conflicts by first assigning individual common attributes to the product classification, and then by assigning the remaining attributes via an attribute category. |
| Some attributes from the attribute category were already assigned to this product classification. The unassigned attributes are now assigned to the product classification. | A few attributes (via some attribute categories) have already been assigned to the product classification. You’re now assigning more attributes through attribute categories. The selected attribute categories include attributes that have already been assigned to the product classification through other attribute categories.  | The attributes from the attribute category that weren’t already assigned to the product classification are now assigned to the product classification. |
| We couldn’t assign the selected attributes because they belong to more than one category. Select a single attribute to an attribute category combination. | A few attributes have already been assigned to the product classification. You’re assigning individual attributes to the product classification, but the selected attributes belong to more than one category.  | Select a single attribute to an attribute category combination and assign it to the product classification.  |