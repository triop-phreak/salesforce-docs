---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705eaa14ee868f94e194101c8b305b5a7f230d487cf7c1469968a4c6c8b78342
title: "Commerce: Fulfillment Order Item Tax"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-fulfillmentorder-itemtax.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-fulfillmentorder-itemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc4d8ac6125b3c549775b3069ee42577e7462f98253357f54d780e809d2f8d0c
products:
  - Data 360
---
# Commerce: Fulfillment Order Item Tax

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Fulfillment Order Item Tax data is a tax that is calculated on the base price of a fulfillment order product.

## DLO to DMO Mapping

These data mappings relate to the FulfillmentOrderItemTax object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                     | DLO Field Data Type | DMO                        | DMO Field Name                   |
| ----------------------------- | ------------------- | -------------------------- | -------------------------------- |
| Id                            | ID                  | FulfillmentOrderProductTax | id                               |
| TaxEffectiveDate              | date                | FulfillmentOrderProductTax | TaxEffectiveDate                 |
| FulfillmentOrderItemTaxNumber | string              | FulfillmentOrderProductTax | Number                           |
| FulfillmentOrderLineItemId    | reference           | FulfillmentOrderProductTax | FulfillmentOrderProductId        |
| Rate                          | percent             | FulfillmentOrderProductTax | TaxRatePercent                   |
| CurrencyIsoCode               | picklist            | FulfillmentOrderProductTax | CurrencyIsoCode                  |
| Amount                        | currency            | FulfillmentOrderProductTax | FulfillmentOrderProductTaxAmount |
| Type                          | picklist            | FulfillmentOrderProductTax | FulfillmentOrderTaxType          |
| SystemModstamp                | dateTime            | FulfillmentOrderProductTax | SystemModstamp                   |
