---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5c966a05cf829032509e5d19656ddaa6f954fce7aaad97d41b0ac4ae90f73b9
title: Example Apex Classes for Transforming Token Data with Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin_samples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_samples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a7750c701785eb4321e35f5e6d99c01e192740b5f39a991f26252c4523112f6
description: Use these sample Apex classes to implement a context service transform plug-in for document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Example Apex Classes for Transforming Token Data with Context Service

Use these sample Apex classes to implement a context service transform plug-in for document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Group Quote Line Items by Selling Model Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_one.htm&release=264.0.0&type=5)**  
    This Apex class groups quote line items by selling model type and returns a structured token format. During document generation, each group is rendered in a separate section.
- **[Group Quote Line Items by Price Range Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_two.htm&release=264.0.0&type=5)**  
    This Apex class groups quote line items into predefined unit price ranges and returns a structured token format. During document generation, each defined price range is rendered in a separate section.
- **[Build a Product Bundle Hierarchy from Token Data Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_three.htm&release=264.0.0&type=5)**  
    This Apex class transforms flat product token data into a parent-child hierarchy based on parent product relationships. During document generation, parent and child items are bundled together with nested child items.

#### See Also

- [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US)
- [Create a Document Template by Using Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&type=5&language=en_US)
- [Context Filters](https://help.salesforce.com/s/articleView?id=ind.context_service_context_filters.htm&type=5&language=en_US)