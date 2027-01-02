---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6be2fb480318cf9ccb35431e9cdb5e805c3252ce867f6e5564fb7fccafd9621
title: "B2C Commerce: Sales Order Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-salesorder.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-salesorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b303f091a8c8bccb35102f6beca5595a94c474e58db872a5ab2d6d0a6021c75e
products:
  - Data 360
---
# B2C Commerce: Sales Order Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Sales Order object represents an order.

## DLO to DMO Mapping

These data mappings relate to the Sales Order object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field            | DLO Field Data Type | DMO         | DMO Field Name                    |
| -------------------- | ------------------- | ----------- | --------------------------------- |
| currencyCodeAlpha3   | text                | Sales Order | Currency Code                     |
|                      | text                | Sales Order | Total Product Amount Currency     |
|                      | text                | Sales Order | Total Product Tax Amount Currency |
|                      | number              | Sales Order | Total Delivery Amount Currency    |
|                      | text                | Sales Order | Total Amount Currency             |
| grandTotalGrossPrice | number              | Sales Order | Grand Total Amount                |
| grossDiscountPrice   | number              | Sales Order | Total Adjustment Amount           |
| orderPlacedTimestamp | date                | Sales Order | Created Date                      |
| shippingGrossPrice   | number              | Sales Order | Total Delivery Amount             |
| shippingTax          | number              | Sales Order | Total Delivery Tax Amount         |
| subtotalGrossPrice   | number              | Sales Order | Total Product Amount              |
| subtotalTax          | number              | Sales Order | Total Product Tax Amount          |
| unique_id            | text                | Sales Order | Sales Order Id                    |
| visitorId            | text                | Sales Order | Sold To Customer                  |
|                      | text                | Sales Order | Account Id                        |
|                      | text                | Sales Order | Bill to Account                   |
|                      | text                | Sales Order | Party                             |
