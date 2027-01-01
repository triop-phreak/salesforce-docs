---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f696ed6dac10c84caf6fe3ca62adf1d04bbb30389f12285961abb31c3e843b98
title: Sample Context Definitions for Context Transformation in Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_samples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_samples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a78dae3c8035e748b33ef6c689973af8f509583d9dd227142ddd9896ce77261
description: Use these example context definitions to understand how hierarchy, grouping, formulas, and default values structure data before document generation when using Data Processing Engine (DPE).
products:
  - Salesforce Document Generation
release: "264"
---
# Sample Context Definitions for Context Transformation in Document Generation

Use these example context definitions to understand how hierarchy, grouping, formulas, and default values structure data before document generation when using Data Processing Engine (DPE).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

All the sample transformations are available here: [Sample Context Definition with Transformations](https://github.com/salesforce-misc/Salesforce-Contracts/tree/main/contract-lifecycle-management/sample-context-definition-with-transformations)

 
| Transformation Scenario | Description |
| --- | --- |
| Create a hierarchy for bundle and standalone products by using parent-child relationships so that bundle items appear with nested child products and standalone items appear separately in the document | Maps Quote and Quote Line Item data to represent bundle relationships that use parent-child references. During document generation, bundle products show with nested child items, and standalone products appear as separate entries. |
| Build a multilevel Quote Hierarchy Context Definition Example for Document Generation | Maps Quote, Quote Line Group, and Quote Line Item data to represent multilevel hierarchies. During document generation, parent groups, child groups, and nested line items are structured and rendered in a hierarchical format. |
| Group Quote Line Items by Selling Model Context Definition Example for Document Generation | Maps Quote Line Item data, including Selling Model Type, to support grouping transformations. During document generation, line items are grouped into sections based on Selling Model Type, such as Evergreen and Term Defined. |
| Calculate Line Item Price by using Formula Context Definition Example for Document Generation | Maps Quote Line Item data required for formula-based transformations, such as quantity and unit price. During document generation, calculated values such as total price are derived and included in the output. |
| Apply Default Image Dimensions Context Definition Example for Document Generation | Maps image source attributes for Quote and Quote Line Item records. During document generation, default values for image attributes, such as height and width, are applied when they aren’t provided in the source data. |