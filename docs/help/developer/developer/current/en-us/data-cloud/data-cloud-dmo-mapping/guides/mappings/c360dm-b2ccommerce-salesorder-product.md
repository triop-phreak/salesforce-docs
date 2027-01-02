---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75c0b629ba6d93821396fc65c786e4c1d64b75b924804dea42d30bf113cc92b0
title: "B2C Commerce: Sales Order Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-salesorder-product.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-salesorder-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38e28a3e978029a9341f13165d9b25f0720122c92389e64b12035e6a85c19d02
products:
  - Data 360
---
# B2C Commerce: Sales Order Product Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Sales Order Product object represents an order.

## DLO to DMO Mapping

These data mappings relate to the Sales Order Product object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field                    | DLO Field Data Type | DMO                 | DMO Field Name             |
| ---------------------------- | ------------------- | ------------------- | -------------------------- |
| currencyCodeAlpha3           | text                | Sales Order Product | Discount Amount Currency   |
|                              | text                | Sales Order Product | List Price Amount Currency |
|                              | text                | Sales Order Product | Unit Price Amount Currency |
|                              | text                | Sales Order Product | Unit Tax Amount Currency   |
| discountAmount               | number              | Sales Order Product | Discount Amount            |
| orderPlacedTimestamp         | date                | Sales Order Product | Created Date               |
|                              | date                | Sales Order Product | Last Modified Date         |
| productId                    | text                | Sales Order Product | Product                    |
| quantityValue                | number              | Sales Order Product | Ordered Quantity           |
| unique_id                    | text                | Sales Order Product | Sales Order Product        |
| unique_orderId               | text                | Sales Order Product | Sales Order                |
| unitGrossPrice               | number              | Sales Order Product | List Price Amount          |
| unitGrossPriceAfterDiscounts | number              | Sales Order Product | Unit Price Amount          |
| unitTax                      | number              | Sales Order Product | Unit Price Amount          |
