---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 428003ca9fc03adfd17101178c865bf79b8771d89587d4ed923beaa2bb000f82
title: runtime_industries_cpq Namespace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_runtime_industries_cpq_namespace.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_runtime_industries_cpq_namespace.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910ac1091b3dcb0a6298f3d875fc994fd67559207838390f696d1b11831e8a2c
description: Integrate real-time configuration checks into your Apex classes to catch product violations during discovery and selection. The runtime_industries_cpq namespace includes a new property that enables configuration rules for a specific transaction ID or transaction context ID.
products:
  - Cross Cloud
release: "262"
---
# runtime\_industries\_cpq Namespace

Integrate real-time configuration checks into your Apex classes to catch product violations during discovery and selection. The runtime\_industries\_cpq namespace includes a new property that enables configuration rules for a specific transaction ID or transaction context ID.

## New Property in Existing Classes

Get details of the executed configuration rules

Use the new `configurationRules` property in the existing `ProductListRepresentation`, `ProductConfigurationRulesOutputRepresentation`, and `ProductConfigurationRulesOutputRepresentation` classes.

#### See Also

- [_Revenue Cloud Developer Guide_: runtime\_industries\_cpq Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_runtime_industries_cpq.htm)