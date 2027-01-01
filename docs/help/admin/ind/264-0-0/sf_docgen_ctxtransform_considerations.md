---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4423aab9f4ead4f6ee9ec49e77f1a43b230f51004c0a2fc126111b31135da09
title: Considerations for Data Transformation with Data Processing Engine for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dadb57edcf5211ac1723695d68e559aa2fb6ec81d3c02ad9a4a0460e61196e98
description: Understand the requirements and guidelines for configuring transformations by using Data Processing Engine (DPE). Learn how configuration impacts hierarchy, grouping, and calculated data in a generated document.
products:
  - Salesforce Document Generation
release: "264"
---
# Considerations for Data Transformation with Data Processing Engine for Document Generation

Understand the requirements and guidelines for configuring transformations by using Data Processing Engine (DPE). Learn how configuration impacts hierarchy, grouping, and calculated data in a generated document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Include all fields that define relationships. Use these fields to build a hierarchy and link records.
    - Object ID, for example Quote ID
    - Parent reference
    - Self-lookup fields for bundles and groups
- Subtype and writeback structure
    - One subtype node per context node
    - One writeback per subtype
    - Use Composite Writeback to merge outputs
- Select JSON structure:
    - Simple: Flat data, for example, Quote
    - Hierarchy: Parent-child relationships
    - Group: Categorized data
- Use join to merge computed values with existing data. Use join to:
    - Add default values
    - Add formula fields
- Include identifier fields to merge correctly data during join. For example:
    - Quote ID
    - Quote Line Item ID
- Make sure that the template matches the JSON structure:
    - Use related records for child data
    - Use children for nested hierarchy
    - Use grouping fields as headers
- Select only required fields in subtype nodes because only selected fields are included in the output JSON.
- Transformation access:
    - Only Salesforce admins with DocGen Designer licenses can configure transformations.
    - At run time, users can execute transformations but can’t configure them.
- Support multiple nested levels, including:
    - Parent-child groups
    - Nested bundles
- Grouping behavior
    - Works on parent-level and child-level data, such as Quote and Quote Line Items.
    - Make sure that the grouping field is mapped in the Context Definition.
- Alias guidelines
    - Use clear and meaningful alias names, for example, Price.
    - Use the same alias consistently across formula node, join node, writeback, and template.
    - Alias names are case-sensitive and must match template tokens exactly.
    - Incorrect alias-mapping results in missing values in the generated document.