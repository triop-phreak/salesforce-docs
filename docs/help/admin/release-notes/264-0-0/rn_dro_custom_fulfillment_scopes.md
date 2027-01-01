---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 807de6b046b183590d76af3c231c3bdb4c0ee164f0cdd7629b69891ef934f6dc
title: Align Fulfillment Dependencies by Using Custom Scopes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dro_custom_fulfillment_scopes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_custom_fulfillment_scopes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a744cc4f2b8ab15160d0cd216448ec93090a8d904e837c6ddb2d765da5a864a
description: Group and sequence fulfillment steps according to your business criteria by using custom scopes for fulfillment step dependencies. A custom scope, such as a group or ramp segment, aligns plan composition with your fulfillment model, making sure that steps are grouped correctly in complex or ramped orders.
products:
  - Cross Cloud
release: "264"
---
# Align Fulfillment Dependencies by Using Custom Scopes

Group and sequence fulfillment steps according to your business criteria by using custom scopes for fulfillment step dependencies. A custom scope, such as a group or ramp segment, aligns plan composition with your fulfillment model, making sure that steps are grouped correctly in complex or ramped orders.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**How:**

Set up a Custom Fulfillment Scope Config with an item context tag, an optional asset context tag, and a fallback scope. Then, in a fulfillment step dependency, set the scope to Custom and select the scope. When an order is submitted, Dynamic Revenue Orchestrator builds the plan dependencies based on your scope settings.

#### See Also

- [_Salesforce Help_: Apply Custom Scopes to Fulfillment Steps and Dependencies (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.dro_custom_scope_step_dependencies.htm&language=en_US)