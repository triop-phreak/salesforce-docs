---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aced8688b47cfb1903f36a523cb74aa4e584a781a448ac172439ace29142008
title: Reverse Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reverse_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reverse_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69bd0357782d0452ea4e1d5c16e4a997ef990822810dc116f6997a296c93c54a
description: Reverse Cardinality enables product designers to specify the number of Source Product instances that can rely on a Target product instance within a Relies On relationship. In reverse cardinality, users can define how many source product instances rely on a target product instance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Reverse Cardinality

Reverse Cardinality enables product designers to specify the number of Source Product instances that can rely on a Target product instance within a Relies On relationship. In reverse cardinality, users can define how many source product instances rely on a target product instance.

Minimum Cardinality Validation: Cardinality validation ensures that each source product has at least a specified number of target products linked to it. If this requirement isn’t met, the system shows an error message.

Reverse Cardinality Placeholders:

- Reverse Max Quantity: Specifies the maximum number of Target Products that can be linked to each Source Product.
- Reverse Min Quantity: Specifies the minimum number of Target Products that must be linked to each Source Product.

Cart Validation: When a product is added to your cart, the system checks that the number of target products linked to each source product adheres to the reverse cardinality rules.

Default Context: The system automatically checks reverse cardinality whenever products are added to your cart.

Reverse Cardinality is crucial for maintaining appropriate relationships between products. It ensures that each Source Product is correctly associated with the right number of Target Products, helping to prevent errors and providing a smooth shopping experience.