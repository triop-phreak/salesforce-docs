---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 782da6cf3206b112d4306ac5f8ddfab92a8abc8b466fb4dc8dda5c128901628b
title: "Commerce: Fulfillment Order Item Adjustment"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-fulfillmentorder-itemadj.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-fulfillmentorder-itemadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6548510fe3827f300d26ac922a3907743b443fa2c301e6ded0379bcaf8dc2dc9
products:
  - Data 360
---
# Commerce: Fulfillment Order Item Adjustment

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Fulfillment Order Item Adjustment data is a price adjustment that is calculated at the level of a specific fulfillment order product.

## DLO to DMO Mapping

These data mappings relate to the FulfillmentOrderItemAdjustment object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                            | DLO Field Data Type | DMO                                    | DMO Field Name                   |
| ------------------------------------ | ------------------- | -------------------------------------- | -------------------------------- |
| Id                                   | ID                  | FulfillmentOrderProductPriceAdjustment | id                               |
| FulfillmentOrderItemAdjustmentNumber | string              | FulfillmentOrderProductPriceAdjustment | FulfOrderProdtPriceAdjNbrText    |
| FulfillmentOrderLineItemId           | reference           | FulfillmentOrderProductPriceAdjustment | FulfillmentOrderProductId        |
| OrderItemAdjustLineSummaryId         | reference           | FulfillmentOrderProductPriceAdjustment | SalesOrderProductPriceAdjustment |
| Amount                               | currency            | FulfillmentOrderProductPriceAdjustment | AdjustmentAmount                 |
| TotalTaxAmount                       | currency            | FulfillmentOrderProductPriceAdjustment | TotalAdjustmentTaxAmount         |
| TotalAmtWithTax                      | currency            | FulfillmentOrderProductPriceAdjustment | TotalAdjustmentAmount            |
| Description                          | reference           | FulfillmentOrderProductPriceAdjustment | Description                      |
| SystemModstamp                       | dateTime            | FulfillmentOrderProductPriceAdjustment | SystemModstamp                   |
