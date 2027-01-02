---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c067f4cbd53a301535a7796539b020a7277de2fa0af8240e655572dfe8255519
title: Product Filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-creation-workflow-steps/product-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/product-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be4878aebc137655db771854876641070c1901421221c51febefa8a75975cc6e
products:
  - Consumer Goods
---

# Product Filter

This section provides information about `Product Filter` criteria.

## setProductFilter2

-   Description: Sets the Product Filter Criteria.
-   Classname: Promotion2BoApiCoreWorkflowSteps
-   Method: `setProductFilter`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.IncludedProducts`|The external IDs of the manual products to include.|Optional|
|`.ExcludedProducts`|The external IDs of the manual products to exclude.|Optional|
|`.Criteria.Category`|The external IDs of the manual categories to include.|Optional|
|`.Criteria.Subcategory`|The external IDs of the manual subcategories to include.|Optional|
|`.Criteria.Brand`|The external IDs of the manual brands to include.|Optional|
|`.Criteria.Package`|The external IDs of the manual packages to include.|Optional|
|`Criteria.Flavor`|The external IDs of the manual flavors to include.|Optional|

This workflow step sets the `Filter_Criteria__c` property for promotion and tactic.


```nolang
{
    "ExcludedProducts": [...],
    "IncludedProducts" : [...],       // Id List of the manual products. These id's can be SFDC Id's or product external ids
    "Criteria": {
        "Brand" : [...],            // An object where the keys indicate the product level and the values the list of selected items. Id's can be SFDC Id's or product external ids
        "Category" : [...]
    }
}
```

