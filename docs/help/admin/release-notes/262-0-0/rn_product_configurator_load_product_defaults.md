---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90a02fe2590c4372bba1be1f35dc0b67119774bf3c2edb8416899b592b7d53aa
title: Load Product Defaults into Constraints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_configurator_load_product_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_load_product_defaults.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367a0aae4f4c35f4426f1152440498ae10b025b658b54befeaf5debb3ca8e49b
description: You can now dynamically include product defaults such as attributes, attribute values, custom fields, and standard fields that are defined in Product Catalog Management (PCM) when you import products from PCM to a constraint. Including defaults results in faster and more accurate quoting, better consistency across quotes, and an improved user experience for sales reps.
products:
  - Cross Cloud
release: "262"
---
# Load Product Defaults into Constraints

You can now dynamically include product defaults such as attributes, attribute values, custom fields, and standard fields that are defined in Product Catalog Management (PCM) when you import products from PCM to a constraint. Including defaults results in faster and more accurate quoting, better consistency across quotes, and an improved user experience for sales reps.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** To import products by using CML Editor, include the `productField` attribute annotation in the constraint to specify which field values to import. When you import products by using Visual Builder, Constraint Rules Engine automatically includes product defaults defined in PCM.

#### See Also

- [_Salesforce Help_: Create a Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&language=en_US)