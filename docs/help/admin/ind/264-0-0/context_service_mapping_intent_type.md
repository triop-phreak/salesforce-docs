---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb12fe5cf97b1f60bc064f0e09dbdb6f00b1556348818de1f2262c50477547e3
title: Mapping Intent Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_mapping_intent_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_mapping_intent_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77102a51076a116f2fde7f5b47703baac1db3d32e19b3dd6b1b0ef779255cd6f
description: Context mapping connects your context structure (a logical data model) with real data. Mapping Intent specifies what you intend to do with this context mapping.
products:
  - Manufacturing
release: "264"
---
# Mapping Intent Types

Context mapping connects your context structure (a logical data model) with real data. Mapping Intent specifies what you intend to do with this context mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

Choose one or more of these intents: Hydration, Persistence, Translation, and Association.

- To read data from a data source (Salesforce objects/data model objects) into the context, select the **Hydration** intent. For the Hydration intent, both one-to-one and many-to-one mappings are supported.
- To write data from the context back to Salesforce objects, select the **Persistence** intent. For the Persistence intent, both one-to-one and one-to-many mappings are supported.
- To translate context data into a different format, select the **Translation** intent. For the Translation intent, both one-to-one and one-to-many mappings are supported. Usually, a context definition can have more than one mapping. Through translation, data that is hydrated using one mapping can be transformed into data corresponding to a different mapping. For example, data that is hydrated from the Quote object can be transformed to an Order mapping.
- To use the mapping metadata for your custom business logic, select the **Association** intent. With the Association intent, all kinds of mappings such as one-to-one, one-to-many, many-to-one, and cross-attribute mappings are supported. However, a mapping with the Association intent cannot be hydrated or persisted using out-of-the-box context APIs.

When you select more than one mapping intent, only the common mappings between the selected intents are supported. For example, if you select both the Translation intent and Hydration intent, then only one-to-one mapping is supported.