---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6572d4fb03408c39a6692aba7de9db7791717591a6edb9599699996ca56ec9b
title: AdditionalContextData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/additionalcontextdata/apex-class-runtime-industries-cpq-additionalcontextdata.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-additionalcontextdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f01b89600d1fb1a96e98bc0ad4073e6d72b3b679b9ede41a2672a29f68f45588
products:
  - Revenue Cloud
---

# AdditionalContextData Class

Contains properties to include a list of additional context data nodes. These nodes are used along with the context definition nodes for data hydration.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[AdditionalContextData Properties](#additionalcontextdata-properties)**  


    Set the AdditionalContextData class property to specify a list of additional nodes for data hydration.


## AdditionalContextData Properties

Set the AdditionalContextData class property to specify a list of additional nodes for data hydration.

The `AdditionalContextData` class includes this property.

-   **[additionalContextData](#additionalcontextdata)**  


    Include a list of additional nodes that are used along with the context definition nodes for data hydration. The maximum number of supported nodes is 10.


### `additionalContextData`

Include a list of additional nodes that are used along with the context definition nodes for data hydration. The maximum number of supported nodes is 10.

#### Signature

`public List<runtime_industries_cpq.ContextDataInput> additionalContextData {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ContextDataInput](https://developer.salesforce.com/docs/revenue/revenue-management/contextdatainput/apex-class-runtime-industries-cpq-contextdatainput.md#contextdatainput-class)>

