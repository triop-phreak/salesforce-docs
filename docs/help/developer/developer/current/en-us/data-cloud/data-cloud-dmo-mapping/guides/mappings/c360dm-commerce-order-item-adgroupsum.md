---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bae78268facdf015110a892914306a4ba5e56dfa66a2f0facb9ce47632e342
title: "Commerce: Order Adjustment Group Summary Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-order-item-adgroupsum.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-order-item-adgroupsum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4afe1e9051b8a13f64b65b2c817cbc6bef5beea80c36115a41377872a372cff8
products:
  - Data 360
---
# Commerce: Order Adjustment Group Summary Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Adjustment Group Summary data is a change to the price of a product that’s made before order fulfillment. A sales order price adjustment can be composed of sales order Product price adjustments that allocate the overall adjustment amount to products and services.

## DLO to DMO Mapping

These data mappings relate to the OrderAdjustmentGroupSummary object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                   | DLO Field Data Type | DMO                                            | DMO Field Name                  |
| --------------------------- | ------------------- | ---------------------------------------------- | ------------------------------- |
| Id                          | ID                  | PriceAdjustmentGroup                           | id                              |
| Name                        | string              | PriceAdjustmentGroup                           | Name                            |
| Description                 | textarea            | SalesOrderPriceAdjustment                      | Description                     |
|                             |                     | PriceAdjustmentGroup                           |
| CurrencyIsoCode             | picklist            | SalesOrderPriceAdjustment                      | CurrencyId                      |
|                             |                     | PriceAdjustmentGroup                           |
| Type                        | picklist            | PriceAdjustmentGroup                           | SalesOrderPriceAdjustmentTypeID |
| OrderSummaryId              | picklist            | SalesOrderPriceAdjustment                      | SalesOrderId                    |
| AdjustmentBasisReferenceId  | reference           | SalesOrderPriceAdjustment                      | CouponId                        |
| AdjustmentCauseId           | reference           | SalesOrderPriceAdjustment                      | PromotionId                     |
| OriginalOrderItemAdjGroupId | reference           | SalesOrderPriceAdjustment                      | OriginalPriceAdjustmentGroupId  |
| GrandTotalAmount            | currency            | SalesOrderPriceAdjustment                      | GrandTotalAmount                |
| TotalAmount                 | currency            | SalesOrderPriceAdjustment                      | AdjustmentAmount                |
| TotalTaxAmount              | currency            | SalesOrderPriceAdjustment                      | TotalAdjustmentTaxAmount        |
| SystemModstamp              | dateTime            | SalesOrderPriceAdjustment/PriceAdjustmentGroup | SystemModstamp                  |
