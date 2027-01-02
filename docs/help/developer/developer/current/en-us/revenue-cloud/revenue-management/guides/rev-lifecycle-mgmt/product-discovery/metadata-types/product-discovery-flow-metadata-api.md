---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf05d804c22fcff44b055539be8bcd9da41698e8b2ae9c8be9b6e120e341671
title: Flow for Product Discovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/metadata-types/product-discovery-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-discovery-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22297764bfce8e8091b714891395c248e78349f4d6e9f26600dacdc09f67de95
products:
  - Revenue Cloud
---

# Flow for Product Discovery

Represents the metadata associated with a flow. With Flow, you can create an application that takes users through a series of pages to query and update the records in the database. You can also run logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Product Discovery exposes additional actionType values for the FlowActionCall metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values for Product Discovery are `findProducts`—Search for the products from a catalog, category, or subcategory by using the specified search term, `GetProducts`—Get products from the specified catalog, category, or subcategory, including product qualification and pricing details, `GetProductDetails`—Get details such as attributes, hierarchy, and cardinality for the specified product, `executeQualificationProcedure`—Execute a qualification procedure, which returns the qualification status for the specified products, `getCatalogDetails`—Get details of a catalog record, `getCatalogs`—Get a list of catalog records, `getCategories`—Get the list of categories associated with a catalog record, `getCategoryDetails`—Get details of a category record, `getMultipleProductDetails`—Get product details for a list of products, `searchPrdctWithGuidedSelection`—Use guided product selection to search for products, or `getRecommendedProducts`—Retrieve a list of recommended products for a quote or order by using the Constraint Rule Engine.|

