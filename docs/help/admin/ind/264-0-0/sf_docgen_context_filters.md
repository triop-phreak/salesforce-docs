---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c9aae2e6686de1e04c59e3d49366a48ed56b916962e04354744c425b649e0d3
title: Context Filters for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_context_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f6a86c04dd9e909053d46a13154f4762cf04ccc97d9b373a1a673257dbe3fe5
description: Document generation often pulls data from complex models that return more records than a document requires. To exclude irrelevant data, use filters to control which data the context service fetches before generating a document. When you add a filter to a template, document generation applies the filter every time a document is rendered.
products:
  - Salesforce Document Generation
release: "264"
---
# Context Filters for Document Generation

Document generation often pulls data from complex models that return more records than a document requires. To exclude irrelevant data, use filters to control which data the context service fetches before generating a document. When you add a filter to a template, document generation applies the filter every time a document is rendered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You define context filters in a context definition. Each filter belongs to a single context definition and becomes available automatically when you use that context definition in a document template. Filters are optional. If you don’t select a filter, document generation uses all records returned by the context definition and mapping.

## What Context Filters Do

A context filter can refine data in three ways:

- Filter records by using defined conditions
- Sort records by a single attribute
- Limit records returned after sorting

Context filters operate on context nodes and attributes, not directly on Salesforce object fields. These nodes and attributes come from the canonical structure defined in the context definition. All filter conditions use AND logic. The UI doesn’t support OR conditions and complex expressions that combine multiple condition types.

## How Context Filters Work with Document Generation

When you generate a document by using context service, it evaluates the context definition and token mapping. It then applies the selected filter and passes the filtered token data to document generation to populate the template.

If you configure a transform plug-in, document generation passes the filtered token data to the transform logic. Filters always apply before transformation. See [Transform Token Data with Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin.htm&release=264.0.0&type=5 "Reshape and enrich token data before document generation by using a transform plug-in to apply Apex logic. You can build hierarchies, group related records, or perform custom calculations that the context service alone can’t handle. You can use a transform plug-in in conjunction with a context filter. Document generation applies the template’s context filter before running the transform plug-in.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note If a filter references an unmapped attribute, document generation fails at run time.

You can create context filters to refine line items included in a document. For example, you can:

- Filter quote line items based on quantity or price thresholds.
- Sort filtered items in descending or ascending order.
- Limit the output to the most relevant records for the document.

When you generate the document, only the filtered and sorted line items appear. The template layout doesn’t change. Only the data passed into the template changes.

## Scope and Support

- You can select only one context filter per document template.
- Filters apply only to future document generations.
- Filters don’t modify Salesforce data.
- Document generation supports context filters only when the context service is the token mapping method.
- Document generation in the Omnistudio managed package doesn’t support context service or context filters.

- **[Apply a Context Filter for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filter_apply.htm&release=264.0.0&type=5)**  
    Apply a filter to a template to control which data the context service fetches each time the template is used to generate a document. A context filter can refine data by applying defined conditions, sort records by a single attribute, or limit the number of records returned after sorting.
- **[Context Filter Capabilities and Limits](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters_limits.htm&release=264.0.0&type=5)**  
    Review supported capabilities and limits for context filters in Salesforce Document Generation.
- **[Using a Context Filter Versus a Transform Plug-In for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters_vs_plugin.htm&release=264.0.0&type=5)**  
    Understand when to use a context filter or a transform plug-in in document generation.