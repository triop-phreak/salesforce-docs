---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01337d92875d3b79e16b6acff86ca4bc9833e9bf85c337f2ad9b7ba3e1e63e0a
title: "Commerce: Order Delivery Group Summary Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-orderdeliv-grsum.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-orderdeliv-grsum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b14c2e43d200a21fbc7afc30e6275e0a6751fa33a75ddec615343bf07c94199a
products:
  - Data 360
---
# Commerce: Order Delivery Group Summary Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Delivery Group Summary data is information about the method that the buyer uses to compensate a seller for a service or product purchased.

## DLO to DMO Mapping

These data mappings relate to the OrderDeliveryGroupSummaryobject included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                    | DLO Field Data Type | DMO                     | DMO Field Name                      |
| ---------------------------- | ------------------- | ----------------------- | ----------------------------------- |
| Id                           | ID                  | SalesOrderDeliveryGroup | id                                  |
| OrderSummaryId               | reference           | SalesOrderDeliveryGroup | SalesOrderId                        |
| CurrencyIsoCode              | picklist            | SalesOrderDeliveryGroup | TotalDeliveryChargeAmountCurrencyId |
|                              |                     |                         | TotalDeliveryAmountCurrencyId       |
| OrderDeliveryMethodId        | reference           | SalesOrderDeliveryGroup | OrderDeliveryMethodId               |
| OriginalOrderDeliveryGroupId | reference           | SalesOrderDeliveryGroup | OriginalDeliveryGroupId             |
| Description                  | textarea            | SalesOrderDeliveryGroup | Description                         |
| SystemModstamp               | dateTime            | SalesOrderDeliveryGroup | SystemModstamp                      |
| GiftMessage                  | textarea            | SalesOrderDeliveryGroup | GiftMessageText                     |
| IsGift                       | boolean             | SalesOrderDeliveryGroup | IsGift                              |
| DeliveryInstructions         | textarea            | SalesOrderDeliveryGroup | DeliveryInstructionsText            |
| DesiredDeliveryDate          | dateTime            | SalesOrderDeliveryGroup | DesiredDeliveryDate                 |
| PromisedDeliveryDate         | dateTime            | SalesOrderDeliveryGroup | PromisedDate                        |
| TotalLineAmount              | currency            | SalesOrderDeliveryGroup | TotalDeliveryChargeAmount           |
| TotalLineTaxAmount           | currency            | SalesOrderDeliveryGroup | TotalDeliveryChargeTaxAmount        |
| TotalAdjustmentAmount        | currency            | SalesOrderDeliveryGroup | TotalDeliveryAdjustmentAmount       |
| TotalAdjustmentTaxAmount     | currency            | SalesOrderDeliveryGroup | TotalDeliveryAdjustmentTaxAmount    |
| TotalAmount                  | currency            | SalesOrderDeliveryGroup | TotalPriceAmount                    |
| TotalTaxAmount               | currency            | SalesOrderDeliveryGroup | TotalDeliveryTaxAmount              |
| GrandTotalAmount             | currency            | SalesOrderDeliveryGroup | GrandTotalDeliveryAmount            |
| TotalAdjustmentAmtWithTax    | currency            | SalesOrderDeliveryGroup | TotalWithTaxAdjustmentAmount        |
| TotalLineAmt                 | currency            | SalesOrderDeliveryGroup | TotalWithTaxDelivChargeAmount       |
