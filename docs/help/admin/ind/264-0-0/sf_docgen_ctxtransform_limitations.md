---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d21159393048705325f39ca85b015f6c6d328045a00763fb4161deef063eb56e
title: Considerations for Context Transformation in Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5ed4f191c86f39a2fb26e2eb0c08e860d31aa48754a9e2e2eb110c186252b2
description: Keep these considerations in mind when you design templates, configure Data Processing Engine (DPE), and generate documents. These constraints impact how you structure context definitions, transformation logic, and document templates.
products:
  - Salesforce Document Generation
release: "264"
---
# Considerations for Context Transformation in Document Generation

Keep these considerations in mind when you design templates, configure Data Processing Engine (DPE), and generate documents. These constraints impact how you structure context definitions, transformation logic, and document templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Transformation and Context Support

- You can’t use context transformation when the context token processing type is Large.
- Define and transform all context nodes in the transformation, even if you don’t intend to use the nodes in the output. You can create a partial transformation.
- Ordering criteria defined by using context filters doesn’t apply during context transformation. DPE doesn’t support ordering for JSON writebacks.

## JSON Structure and Token Behavior

- Child-level transformations don’t support the DT\_ prefix. Repeated tokens for child records use fixed node names, such as related records and children, and aren’t prefixed with DT\_.
- You can’t control grouping node names or child record node names in the generated JSON. The template must use the default node names for related records and children.
- You can use multiple group-by attributes in a single transformation.

## Composite Writeback

- To build the hierarchy, composite writeback requires a defined relationship between nodes.
- You can perform composite writeback for parent-sibling nodes only when a relationship exists. For example, you can’t combine unrelated top-level objects, such as Quote and Account.

## Configuration and Access

- Only Salesforce admins with DocGen Designer licenses can configure transformations.
- You can’t preview a context transformation during creation. Validate a transformation by running document generation with sample data.
- When applying a context transformation, you must configure the Business Object Type (businessObjectType) for Data True Up tokens. If it isn’t configured, the document generation request fails.