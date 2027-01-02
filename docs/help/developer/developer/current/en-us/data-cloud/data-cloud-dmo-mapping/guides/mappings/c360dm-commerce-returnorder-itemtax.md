---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06d1c76d5c29ee31af1ee08a173a0f182e2225cc2abc4c35eb649f5af7c5a9fc
title: "Commerce: Return Order Item Tax Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-returnorder-itemtax.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-returnorder-itemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ebf914e52797ddea4edf421564d5ce7871830ba8156ea3519e9679585946ccd
products:
  - Data 360
---
# Commerce: Return Order Item Tax Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Return Order Item Tax data is information about the tax amount adjustments made for the return order product.

## DLO to DMO Mapping

These data mappings relate to the ReturnOrderItemTax object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                     | DLO Field Data Type | DMO                   | DMO Field Name                 |
| ----------------------------- | ------------------- | --------------------- | ------------------------------ |
| Id                            | ID                  | ReturnOrderProductTax | id                             |
| TaxEffectiveDate              | date                | ReturnOrderProductTax |                                |
| ReturnOrderItemAdjustmentId   | reference           | ReturnOrderProductTax | ReturnOrderProductAdjustmentid |
| ReturnOrderItemTaxNumber      | string              | ReturnOrderProductTax |                                |
| ReturnOrderLineItemId         | reference           | ReturnOrderProductTax | ReturnOrderItemId              |
| OrderItemTaxLineItemSummaryId | reference           | ReturnOrderProductTax | SalesOrderProductTaxId         |
| Rate                          | percent             | ReturnOrderProductTax | TaxRatePercent                 |
| CurrencyIsoCode               | picklist            | ReturnOrderProductTax | Currency                       |
| Amount                        | currency            | ReturnOrderProductTax | TaxAmount                      |
| Type                          | picklist            | ReturnOrderProductTax | ReturnOrderProductTaxType      |
| Description                   | textarea            | ReturnOrderProductTax | Description                    |
| SystemModstamp                | dateTime            | ReturnOrderProductTax | SystemModstamp                 |
