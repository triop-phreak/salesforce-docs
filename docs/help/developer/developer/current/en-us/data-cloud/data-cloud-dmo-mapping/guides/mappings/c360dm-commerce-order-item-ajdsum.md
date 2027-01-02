---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 896bdef772822e0c703cb4777a59705afcb01f14720e6a84398cc592bd7d6022
title: "Commerce: Order Item Adjustment Line Summary Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-order-item-ajdsum.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-order-item-ajdsum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20af726b74de6c03d7c85c2d3706446dfa5b4de481ee0230c3e5770e88c0019f
products:
  - Data 360
---
# Commerce: Order Item Adjustment Line Summary Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Item Adjustment Line Summary data is information about a change to the price of a sales order product that is made before order fulfillment. A sales order product price adjustment can stand alone or be related to a sales order level adjustment.

## DLO to DMO Mapping

These data mappings relate to the OrderItemAdjustmentLineSummaryobject included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                             | DLO Field Data Type | DMO                              | DMO Field Name                         |
| ------------------------------------- | ------------------- | -------------------------------- | -------------------------------------- |
| Id                                    | ID                  | SalesOrderProductPriceAdjustment | id                                     |
|                                       |                     | ProductAdjustmentGroup           |
| Name                                  | string              | PriceAdjustmentGroup             | Name                                   |
| Description                           | textarea            | SalesOrderProductPriceAdjustment | Description                            |
|                                       |                     | ProductAdjustmentGroup           |
| OrderSummaryId                        | picklist            | SalesOrderProductPriceAdjustment | SalesOrderId                           |
| AdjustmentBasisReferenceId            | reference           | PriceAdjustmentGroup             | CouponId                               |
| AdjustmentCauseId                     | reference           | PriceAdjustmentGroup             | PromotionId                            |
| OriginalOrderItemAdjustmentLineItemId | reference           | PriceAdjustmentGroup             | OriginalPriceAdjustmentGroupId         |
| TotalAmtWithTax                       | currency            | SalesOrderProductPriceAdjustment | SalesOrderProductPriceAdjustmentAmount |
| Amount                                | currency            | SalesOrderProductPriceAdjustment | AdjustmentAmount                       |
|                                       |                     | ProductAdjustmentGroup           |
| TotalTaxAmount                        | currency            | SalesOrderProductPriceAdjustment | AdjustmentTaxAmount                    |
| SystemModstamp                        | dateTime            | SalesOrderProductPriceAdjustment | SystemModstamp                         |
|                                       |                     | ProductAdjustmentGroup           |
