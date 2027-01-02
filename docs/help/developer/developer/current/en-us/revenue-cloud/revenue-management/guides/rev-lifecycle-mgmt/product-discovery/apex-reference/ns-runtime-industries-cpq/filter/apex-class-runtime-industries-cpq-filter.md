---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36a0c20998845e2de22cb077babb1fb5637ef88ec4235a679b78f50de4f72d5e
title: Filter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/filter/apex-class-runtime-industries-cpq-filter.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c25d6dc58fa5f6496d8edac583449274d294a383f958579e4c8b1e007dd5d8b7
products:
  - Revenue Cloud
---

# Filter Class

Contains the criteria property to store the details of a filter criteria, which is used to filter records.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[Filter Properties](#filter-properties)**  


    Learn more about the properties available with the Filter class.


## Filter Properties

Learn more about the properties available with the Filter class.

The `Filter` class includes these properties.

-   **[criteria](#criteria)**  


    Get the filter criteria to filter the records.


### `criteria`

Get the filter criteria to filter the records.

#### Signature

`public List<runtime_industries_cpq.FilterCriteriaInputRepresentation> criteria {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.FilterCriteriaInputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/filtercriteriainputrepresentation/apex-class-runtime-industries-cpq-filtercriteriainputrepresentation.md#filtercriteriainputrepresentation-class)>

