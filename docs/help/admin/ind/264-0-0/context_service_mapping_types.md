---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a8b4b95eff99b342166047a87e05fc5a50966ea2aca0fdaf0d8ebd9e54ad15
title: Mapping Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_mapping_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_mapping_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b5f830eaf70edf89fd4985b2341dbbc4d06e864d216d90a044f687f55df50d1
description: Mapping types specify where to retrieve data for your context definitions. You can map all context definitions to a source object. The source object can be a standard object, data model object, context definition object, or any other input data source that you choose. Map your definition automatically or manually.
products:
  - Manufacturing
release: "264"
---
# Mapping Types

Mapping types specify where to retrieve data for your context definitions. You can map all context definitions to a source object. The source object can be a standard object, data model object, context definition object, or any other input data source that you choose. Map your definition automatically or manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

Context Service has two mapping types—Automatic Salesforce Object Mapping and Input Mapping.

![Add Context Mapping page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_add_context_mapping.png)

## Automatic Salesforce Object Mapping

To automatically match your nodes and attributes to standard objects, select Automatic Salesforce Object mapping on the Add Context Mapping page. When you select automatic object mapping, Context Service maps the fields in the context definition’s structure to the fields with the same name in Salesforce objects. For example, if you have an Account node with an attribute called Name in your context definition’s structure, and an object field called Name, the context definition field is automatically mapped to the object field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

- If you don’t select automatic mapping, you can manually map the nodes and attributes in the context definition’s structure to Salesforce objects, or to the objects (nodes and attributes) in another context definition.
- You can select a single type of data source for each mapping.

## Input Mapping

To hydrate context based on the input data to be passed along with the hydration request, select input mapping. This method differs from hydrating using Salesforce objects or custom objects. During input mapping, define a mapping between the nodes and fields in the input JSON and the nodes and attributes in the context definition.

After you define your context definition and its structure, you can generate Input Mapping.

- On the Context Definition Details page, on the Map Data tab, select **Input Mapping**.
- To generate a mapping only for the blank attributes, click **Retain and Generate**.