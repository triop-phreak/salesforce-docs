---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38607c4530a6dce1a2ac8d4186c87dedbd947b0317fa24601e1c75da672fc2a7
title: "Commerce: Order Item Tax Line Item Summary Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-order-item-tax.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-order-item-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e28899ba0e1a51d505debeecc3b2ff8ef2a8bbccc2fc12aeae23bb3d69987af
products:
  - Data 360
---
# Commerce: Order Item Tax Line Item Summary Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Item Tax Line Item Summary data is a charge imposed by a government entity. The tax types are aligned to phases of the process: SalesOrderTax, FulfillmentProductTax, and ShipmentProductTax.

## DLO to DMO Mapping

These data mappings relate to the OrderItemTaxLineItemSummary object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                        | DLO Field Data Type | DMO                  | DMO Field Name                 |
| -------------------------------- | ------------------- | -------------------- | ------------------------------ |
| Id                               | ID                  | SalesOrderProductTax | id                             |
|                                  |                     | Tax                  |
| Amount                           | currency            | SalesOrderProductTax | SalesOrderTaxAmount            |
|                                  |                     |                      | TaxAmount                      |
| CurrencyIsoCode                  | picklist            | Tax                  | CurrencyId                     |
| Description                      | textarea            | SalesOrderProductTax | Description                    |
|                                  |                     | Tax                  |
| Name                             | string              | SalesOrderProductTax | Name                           |
|                                  |                     | Tax                  |
| OrderItemAdjustmentLineSummaryId | reference           | Tax                  | SalesOrderProductPriceAdjTaxId |
| OrderItemSummaryId               | reference           | SalesOrderProductTax | SalesOrderProductId            |
| OriginalOrderItemTaxLineItemId   | reference           | SalesOrderProductTax | OriginalSalesOrderProductTaxId |
| Rate                             | percent             | Tax                  | TaxRatePercent                 |
| TaxEffectiveDate                 | date                | SalesOrderProductTax | TaxEffectiveDate               |
| Type                             | picklist            | SalesOrderProductTax | SalesOrderTaxTypeId            |
|                                  |                     | Tax                  |
| SystemModstamp                   | dateTime            | Tax                  | SystemModstamp                 |
