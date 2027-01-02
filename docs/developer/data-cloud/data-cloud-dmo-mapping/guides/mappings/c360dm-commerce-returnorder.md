---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e7103f9a9edbf22c9fdbe35b5ca793e387208b2041cccd8dd3e680935c06637
title: "Commerce: Return Order Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-returnorder.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-returnorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27228116374889a46cea2a0d0cf60aa589cc8a3b00b26a5c3498a666e3606c92
products:
  - Data 360
---
# Commerce: Return Order Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Return Order data is about the return of order products in Salesforce Order Management.

## DLO to DMO Mapping

These data mappings relate to the ReturnOrder object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                     | DLO Field Data Type | DMO         | DMO Field Name                |
| ----------------------------- | ------------------- | ----------- | ----------------------------- |
| Id                            | id                  | ReturnOrder | Id                            |
| CaseId                        | reference           | ReturnOrder | CaseId                        |
| CurrencyIsoCode               | picklist            | ReturnOrder | CurrencyCode                  |
| ExpectedArrivalDate           | dateTime            | ReturnOrder | ExpectedArrivalDate           |
| OrderSummaryId                | reference           | ReturnOrder | SalesOrderId                  |
| ReturnOrderNumber             | string              | ReturnOrder | ReturnAutorizationNumber      |
| TotalFeeAdjustAmount          | currency            | ReturnOrder | TotalFeeAdjustAmount          |
| TotalFeeAdjustAmtWithTax      | currency            | ReturnOrder | TotalFeeAdjustAmtWithTax      |
| TotalFeeAdjustTaxAmount       | currency            | ReturnOrder | TotalFeeAdjustTaxAmount       |
| TotalFeeAmount                | currency            | ReturnOrder | TotalFeeAmount                |
| TotalFeeAmtWithTax            | currency            | ReturnOrder | TotalFeeAmtWithTax            |
| TotalFeeTaxAmount             | currency            | ReturnOrder | TotalFeeTaxAmount             |
| SystemModstamp                | dateTime            | ReturnOrder | SystemModstamp                |
| AccountId                     | reference           | ReturnOrder | CustomerAccountId             |
| TotalAmount                   | currency            | ReturnOrder | TotalAmount                   |
| GrandTotalAmount              | currency            | ReturnOrder | GrandTotalAmount              |
| TotalDeliveryAdjustAmount     | currency            | ReturnOrder | TotalDeliveryAdjustAmount     |
| TotalDeliveryAdjustAmtWithTax | currency            | ReturnOrder | TotalDeliveryAdjustAmtWithTax |
| TotalDeliveryAdjustTaxAmount  | currency            | ReturnOrder | TotalDeliveryAdjustTaxAmount  |
| TotalDeliveryAmount           | currency            | ReturnOrder | TotalDeliveryAmount           |
| TotalDeliveryAmtWithTax       | currency            | ReturnOrder | TotalDeliveryAmtWithTax       |
| TotalDeliveryTaxAmount        | currency            | ReturnOrder | TotalDeliveryTaxAmount        |
| TotalProductAdjustAmount      | currency            | ReturnOrder | TotalProductAdjustAmount      |
| TotalProductAdjustAmtWithTax  | currency            | ReturnOrder | TotalProductAdjustAmtWithTax  |
| TotalProductAdjustTaxAmount   | currency            | ReturnOrder | TotalProductAdjustTaxAmount   |
| TotalTaxAmount                | currency            | ReturnOrder | TotalTaxAmount                |
| Status                        | picklist            | ReturnOrder | ReturnOrderStatusId           |
| StatusCategory                | picklist            | ReturnOrder | StatusCategory                |
| Description                   | textarea            | ReturnOrder | Description                   |
| TotalProductAmount            | currency            | ReturnOrder | TotalProductAmount            |
| TotalProductAmtWithTax        | currency            | ReturnOrder | TotalProductAmtWithTax        |
| TotalProductTaxAmount         | currency            | ReturnOrder | TotalProductTaxAmount         |
