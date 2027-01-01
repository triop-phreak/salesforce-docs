---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c77a16b863985c01df4b06175d0fca80bd0f0f38589313aba15818d4275f6cf8
title: Optional Coverage and Coverage Relationship Rules Inheritance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_optional_coverage_and_coverage_relationship_rules_inheritance_604348.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_and_coverage_relationship_rules_inheritance_604348.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fe237c468cb6a1b987e2127f80fd1aded60fcc934dea81126595518dbc67142
description: When you set up optional coverage rules and coverage relationship rules on a product class, all product models you create based on that product class inherit those rules.
products:
  - Insurance
release: "264"
---
# Optional Coverage and Coverage Relationship Rules Inheritance

When you set up optional coverage rules and coverage relationship rules on a product class, all product models you create based on that product class inherit those rules.

You can't override inherited optional coverage rules or coverage relationship rules on a product model. The inherited rules will be displayed but grayed out.

You also can't add any optional coverage rules to a product model that's based on a product class.

You can't delete optional coverage rules that a product model inherited from a product class.

Instead, you must go back to the product class and make changes to the rules on the product class. These changes will be inherited by every product model that's based on this product class.

You can add optional coverage rules to product models if they don't exist on the product class, and so are not inherited.