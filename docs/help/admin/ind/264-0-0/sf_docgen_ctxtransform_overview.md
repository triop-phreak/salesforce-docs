---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ecb68adc3dd72ac3a9a19aa5443d3a2f38f7b09feee26246313d76234b97f53
title: Transform Context Data for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6eddc2166cb352be5522d48f093965d4552844369a6d48c0904b819a452803b
description: A DocGen transformation is how you prepare data before a document is generated. You can reshape flat data into hierarchies, group related records, and derive the values a template should show such as, nesting products under a bundle or calculating totals. The Data Processing Engine (DPE) uses a context definition to run that logic and output structured JSON; document generation then reads that JSON to fill the template. Together, the transformation step closes the gap between source records and a predictable structure for the template.
products:
  - Salesforce Document Generation
release: "264"
---
# Transform Context Data for Document Generation

A DocGen transformation is how you prepare data before a document is generated. You can reshape flat data into hierarchies, group related records, and derive the values a template should show such as, nesting products under a bundle or calculating totals. The Data Processing Engine (DPE) uses a context definition to run that logic and output structured JSON; document generation then reads that JSON to fill the template. Together, the transformation step closes the gap between source records and a predictable structure for the template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Key Capabilities

- Hierarchy: Represent bundle hierarchies and group relationships by using parent-child structures, supporting up to five levels of nesting. For example, group accessories such as Mouse and Keyboard under a parent product such as laptop.
- Multilevel hierarchy: Build hierarchical structures across related objects, such as Quote → Quote Line Group → Quote Line Item, or across multiple levels, such as Region, Country, and City.
- Grouping: Group records based on attributes or conditions, such as Selling Model Type, to organize data into categorized sections.
- Default values: Apply default values for missing fields, such as image height and width, when they aren’t provided in source data. This ensures consistent rendering in the generated document.
- Formula-based transformation: Calculate derived values by using formulas, such as total price from Quantity and Unit Price, or format values before showing them in the document.

## Steps Involved in DocGen Transformation

Complete these steps in a sequence.

- Create a context definition to model your data.
- Select the Is Transform Available checkbox to turn on transformation, and then configure it in the Transform tab.
- Create the DPE definition from the Transform tab. The main node and sub-type nodes are automatically populated based on the context data structure. It is recommended to retain these nodes as is.
- Define transformation logic in the DPE definition, such as hierarchy, grouping, and formulas. This includes configuring Data Source, Data Source Subtype, Formula, Join, and Writeback nodes.
- Create a document template and set the token mapping method to Context Service.
- In the template, select a transformation in the Transformation Name field. Only transformations associated with the selected context definition are available.
- Generate the document. Context Service retrieves data, DPE transforms it, and document generation uses the transformed JSON.

- **[Set Up Data Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_basicsetup.htm&release=264.0.0&type=5)**  
    Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.
- **[Create a Hierarchy Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_hierarchy_usecase.htm&release=264.0.0&type=5)**  
    Use a parent–child transformation to turn source data from records in your org into a hierarchy for document generation, so repeating sections and tables can show parent and child records the way you model relationships in Salesforce. The structure can follow a single object, for example, a parent record and its child records or a chain of related objects and record relationships such as a header and lines, or region and subordinate levels. The document output reflects that hierarchy instead of a flat list of line items or fields.
- **[Create a Multilevel Hierarchy Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_multilevel_hierarchy_usecase.htm&release=264.0.0&type=5)**  
    Create a nested hierarchy across groups, bundles, and products.
- **[Create a Group by Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_groupby_usecase.htm&release=264.0.0&type=5)**  
    Group line items based on selling model type.
- **[Create a Formula-Based Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_formula_usecase.htm&release=264.0.0&type=5)**  
    Calculate derived values such as total price.
- **[JSON Output for Hierarchy Transformation in Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_sample_hierarchy.htm&release=264.0.0&type=5)**  
    This sample JSON output represents hierarchical quote and bundle data structured for document generation.
- **[JSON Output for Multilevel Hierarchy Transformation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_multilevel_hierarchy_sample.htm&release=264.0.0&type=5)**  
    This sample JSON output represents multilevel hierarchical quote and bundle data structured for document generation.
- **[JSON Output for Group and Bundle Hierarchy Transformation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_group_sample.htm&release=264.0.0&type=5)**  
    This sample JSON output represents hierarchical quote data with groups, bundles, and products structured for document generation.
- **[JSON Output Types and Formula Functions for DocGen Transformation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_reference.htm&release=264.0.0&type=5)**  
    DocGen uses these JSON output types and formula capabilities for transformation.
- **[Sample Context Definitions for Context Transformation in Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_samples.htm&release=264.0.0&type=5)**  
    Use these example context definitions to understand how hierarchy, grouping, formulas, and default values structure data before document generation when using Data Processing Engine (DPE).
- **[Considerations for Data Transformation with Data Processing Engine for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_considerations.htm&release=264.0.0&type=5)**  
    Understand the requirements and guidelines for configuring transformations by using Data Processing Engine (DPE). Learn how configuration impacts hierarchy, grouping, and calculated data in a generated document.
- **[Considerations for Context Transformation in Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_limitations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when you design templates, configure Data Processing Engine (DPE), and generate documents. These constraints impact how you structure context definitions, transformation logic, and document templates.

#### See Also

- [Integrate Data Processing Engine with Context Service](https://help.salesforce.com/s/articleView?id=ind.dpe_integrate_context_service.htm&type=5&language=en_US)
- [Transform a Context Definition](https://help.salesforce.com/s/articleView?id=ind.ctx_transform_with_dpe.htm&type=5&language=en_US)