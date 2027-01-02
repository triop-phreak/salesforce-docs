---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 808ffea7e02a8b2f5ae8a17d744a7f3a234bdbda8ca549299dea779f9e5aba69
title: "Commerce: Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-product.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b9b983bda28dae04105bac0757bbf72ae573e10b6dbc29041998ca879f4375d
products:
  - Data 360
---
# Commerce: Product Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Product data is about the product that a company is selling. The Product object includes fields for quantity and revenue.

## DLO to DMO Mapping

These data mappings relate to the Product object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field             | DLO Field Data Type | DMO      | DMO Field Name        |
| --------------------- | ------------------- | -------- | --------------------- |
| Id                    | ID                  | XProduct | id                    |
| CurrencyIsoCode       | picklist            | XProduct | mSRPAmountCurrency    |
| Description           | textarea            | XProduct | Description           |
| Family                | picklist            | XProduct | ProductFamilyId       |
| Name                  | string              | XProduct | Name                  |
| ProductCode           | string              | XProduct | ProductCode           |
| QuantityUnitOfMeasure | picklist            | XProduct | QuantityUnitOfMeasure |
| StockKeepingUnit      | string              | XProduct | productSKU            |
| Type                  | picklist            | XProduct | productType           |
| Serialized            | boolean             | XProduct | IsSerialized          |
