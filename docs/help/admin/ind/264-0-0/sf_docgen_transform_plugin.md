---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18aba279044ea42dd12f3d7c4fdf89be210efe629c4b7a902e297458dcfe8214
title: Transform Token Data with Context Service for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35f180eec5ce52ba0a6d5d5f40310f978bd9574191eeec41e4bad8905f78bc06
description: Reshape and enrich token data before document generation by using a transform plug-in to apply Apex logic. You can build hierarchies, group related records, or perform custom calculations that the context service alone can’t handle. You can use a transform plug-in in conjunction with a context filter. Document generation applies the template’s context filter before running the transform plug-in.
products:
  - Salesforce Document Generation
release: "264"
---
# Transform Token Data with Context Service for Document Generation

Reshape and enrich token data before document generation by using a transform plug-in to apply Apex logic. You can build hierarchies, group related records, or perform custom calculations that the context service alone can’t handle. You can use a transform plug-in in conjunction with a context filter. Document generation applies the template’s context filter before running the transform plug-in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## When to Use the Transform Plug-In

Use the context service transform plug-in when you want to:

- Group related records based on business rules.
- Build parent-child hierarchies, such as bundles.
- Perform custom calculations on token data.
- Reshape token data for template consumption.

Use context filters instead when you only want to filter, sort, or limit records. See [Context Filters for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters.htm&release=264.0.0&type=5 "Document generation often pulls data from complex models that return more records than a document requires. To exclude irrelevant data, use filters to control which data the context service fetches before generating a document. When you add a filter to a template, document generation applies the filter every time a document is rendered.").

## How the Transform Plug-In Works with Document Generation

When you generate a document by using context service, it evaluates the context definition and mapping. If configured, applies the selected context filter, and fetches the token data. Document generation then calls the transform plug-in, which returns transformed token data that document generation uses to populate the template. Filters always apply before transformation. The transform plug-in runs only when the context service is the token mapping method, and document generation uses the transformed output to populate the template.

## Scope, Support, and Consideration

- Use a transform plug-in only when the context service is the token mapping method.
- Associate only one transform plug-in with a document template.
- Run transform logic in Apex without modifying Salesforce data.
- Configure advanced transformations in code because the template designer UI doesn’t expose transform plug-ins.
- Account for Apex governor limits because the transform logic runs in Apex.
- Limit token payload size because large payloads can degrade performance or cause document generation to fail.
- Build all transformation logic by using token data returned by the context service because transform plug-ins don’t accept custom input parameters.
- Control document output through the template and include repeater tokens for each hierarchy level you want to render.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note Omnistudio document generation doesn’t support context service transform plug-ins.

- **[Create a Context Service Transform Plug-In](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_create.htm&release=264.0.0&type=5)**  
    Build hierarchies, group related records, or perform custom calculations by creating a custom Apex class that transforms token data before document generation.
- **[Associate a Transform Plug-In with a Document Template](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_associate.htm&release=264.0.0&type=5)**  
    Configure a document template to use a custom Apex transform plug-in during document generation. Document generation calls the transform plug-in automatically at run time.
- **[Example Apex Classes for Transforming Token Data with Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_samples.htm&release=264.0.0&type=5)**  
    Use these sample Apex classes to implement a context service transform plug-in for document generation.