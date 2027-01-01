---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606bdf24f86afe9dce5231dab8ab3d92b43eac109776e8c0c0e9be31cd6442ef
title: Product Rules Inheritance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_rules_inheritance_604300.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_rules_inheritance_604300.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 578d770fc5383c013020a4afb20ad5ebfc7692d0597705f02b494aab363fa3ef
description: Product rules include eligibility rules and underwriting rules. When you set up product rules on a product class, all product models you create based on that product class inherit those rules.
products:
  - Insurance
release: "264"
---
# Product Rules Inheritance

Product rules include eligibility rules and underwriting rules. When you set up product rules on a product class, all product models you create based on that product class inherit those rules.

You can't override inherited product rules on a product model. The inherited product rules will display but be grayed out. But you can add new, additional product rules to a root product spec associated with a product spec.

Instead, you must go back to the product class and make changes to the rules on the product class. These changes will be inherited by every product model that's based on this product class.

You can add new underwriting rules to a product model that's based on a product class. No inheritance applies if you add underwriting rules--the rules you add will apply only to that one product model.

You can't delete product rules that have been inherited from a product class.