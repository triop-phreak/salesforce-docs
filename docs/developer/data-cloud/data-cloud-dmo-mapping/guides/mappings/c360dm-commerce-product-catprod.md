---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e28546217ce28272d60d97e3b1b4901565d7e119052ceabb3e3a63ad2fd8f0ac
title: "Commerce: Product Category Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-product-catprod.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-product-catprod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69c0ebf6ec165d72e7c648511b70bfc69d78d541d9d76ce1c29413d3d42960c
products:
  - Data 360
---
# Commerce: Product Category Product Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Product Category Product data is the assignment of a product to categories. For example, ShoeXYZ is assigned to the Shoes and Running categories.

## DLO to DMO Mapping

These data mappings relate to the ProductCategoryProduct object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field         | DLO Field Data Type | DMO                    | DMO Field Name    |
| ----------------- | ------------------- | ---------------------- | ----------------- |
| Id                | ID                  | ProductCategoryProduct | id                |
| ProductCategoryId | reference           | ProductCategoryProduct | productCategoryId |
| CreatedDate       | dateTime            | ProductCategoryProduct | CreatedDate       |
| LastActivityDate  | dateTime            | ProductCategoryProduct | lastModifiedDate  |
| ProductId         | reference           | ProductCategoryProduct | productId         |
