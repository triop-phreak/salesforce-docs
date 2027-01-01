---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c749b4a0f80c0fe6fd852a7fd9da7d5c3441db34e8a573dc1c05e4863aff31b
title: Group Individuals into Households
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_unify_households.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_households.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1c7394245146b3060418e03a6dec671e5246ee65d5e775aed9ac837d9177ea
description: Household matching lets you consolidate unified individuals into groups of individuals called households. Households use the Unified Individual object as the primary data model object for the ruleset and output to the Unified Household object.
products:
  - Data 360
release: "264"
---
# Group Individuals into Households

Household matching lets you consolidate unified individuals into groups of individuals called households. Households use the Unified Individual object as the primary data model object for the ruleset and output to the Unified Household object.

Before you can create households, you must first set up a ruleset based on the Individual object and run it to produce Unified Individual profiles. Then set up a ruleset based on the output of an Individual ruleset.

Each household group is designated with a separate UUID. Output from the ruleset is stored in the Unified Household object.

#### See Also

- [_Salesforce Help_: Match Rules for Households](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_households.htm&release=264.0.0&type=5 "You can add only one match rule to a ruleset when configuring household matching in Data 360 identity resolution. Each unified household contains one or more individuals. We recommend matching individuals into households based on either last name and address or on party identifier.")