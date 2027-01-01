---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89efdf84b5f42335ece01e185652507698f2ca6498b04ee49cd02cc5ff5b2854
title: Configure a Context Definition for Qualification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_context_definitions_for_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_context_definitions_for_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27511ec125ed465737fcbc1a54daa799d71b89dd57789f1cfeb61d20c32b37e8
description: For qualification rules, context definitions pass product or product catagory data to your qualification rule procedures. The qualification procedure then evaluates the qualification of products or product categories and returns the qualification or disqualification results back to the context definition.
products:
  - Revenue Cloud
release: "264"
---
# Configure a Context Definition for Qualification Rules

For qualification rules, context definitions pass product or product catagory data to your qualification rule procedures. The qualification procedure then evaluates the qualification of products or product categories and returns the qualification or disqualification results back to the context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

When building a qualification rule, you must map your evaluation criteria in the qualification context definition. However, before you can map the data, you must extend the built-in ProductDiscoveryContext context definition.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip

Before you extend the built-in context definition, check to see if there's an extended context definition you can use. Some organizations already have a customizable context definition called BrowseProductsCtxDefinition.

You can view your existing context definitions in Setup | Context Service | Context Definitions.

To configure a context definition for your qualification rules, follow these instructions:

- **[Extend the ProductDiscoveryContext Context Definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&release=264.0.0&type=5)**  
    To add the nodes, attributes, mappings, and tags for your qualification procedure, extend the ProductDiscoveryContext context definition.
- **[Nodes and Attributes in the ProductDiscoveryContext Context Definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_productdiscoverycontext_context_definition.htm&release=264.0.0&type=5)**  
    The ProductDiscoveryContext context definition contains nodes and attributes that are used by and populated by Product Discovery, pricing procedure, qualification procedure, and object mapping.