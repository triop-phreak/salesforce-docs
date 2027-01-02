---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34cd7a4bf7cfcaa475550140aded15883b4c5408cfff8291a185a51892251ef2
title: RelatedObjectFilterInputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/relatedobjectfilterinputrepresentation/apex-class-runtime-industries-cpq-relatedobjectfilterinputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-relatedobjectfilterinputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d732b333d55ee7926981e27108d82b521b3c597af7366cc1a078f46f9bc6a5e8
products:
  - Revenue Cloud
---

# RelatedObjectFilterInputRepresentation Class

Represents input criteria for filtering products based on related object information, such as account, opportunity, or contract data.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[RelatedObjectFilterInputRepresentation Properties](#relatedobjectfilterinputrepresentation-properties)**  


    Learn more about the properties available with the RelatedObjectFilterInputRepresentation


## RelatedObjectFilterInputRepresentation Properties

Learn more about the properties available with the RelatedObjectFilterInputRepresentation

The `RelatedObjectFilterInputRepresentation` class includes these properties.

-   **[relatedObjectFilter](#relatedobjectfilter)**  


    Get or set the list of related object filters to apply when searching for products.


### `relatedObjectFilter`

Get or set the list of related object filters to apply when searching for products.

#### Signature

`public List<runtime_industries_cpq.RelatedObjectFilter> relatedObjectFilter {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.RelatedObjectFilter>

