---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ab727a758b677973af2145622b60c4c35b0f594f95900a8c999d68f40eeb927
title: "Commerce: Return Order Line Item Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-returnorder-line.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-returnorder-line.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01cdef2eb9a15a92babd1467845bffa494351aa4b806b9b6afc8b885ab5a062b
products:
  - Data 360
---
# Commerce: Return Order Line Item Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Return Order Line Item data is information about a product that a customer has returned to the seller.

## DLO to DMO Mapping

These data mappings relate to the ReturnOrderLineItem object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                    | DLO Field Data Type | DMO                | DMO Field Name          |
| ---------------------------- | ------------------- | ------------------ | ----------------------- |
| Id                           | ID                  | ReturnOrderProduct | id                      |
| CurrencyIsoCode              | picklist            | ReturnOrderProduct | RepaymentAmountCurrency |
| OrderItemSummaryId           | reference           | ReturnOrderProduct |                         |
| Product2Id                   | reference           | ReturnOrderProduct | ProductId               |
| QuantityReturned             | double              | ReturnOrderProduct | ReturnedQuantityCount   |
| QuantityUnitOfMeasure        | picklist            | ReturnOrderProduct | ReturnedQuantityUOM     |
| ReasonForReturn              | picklist            | ReturnOrderProduct | ReturnReasonCode        |
| RepaymentMethod              | picklist            | ReturnOrderProduct | RepaymentMethod         |
| ReturnOrderId                | reference           | ReturnOrderProduct | ReturnOrderId           |
| ReturnOrderLineItemNumber    | string              | ReturnOrderProduct | ReturnOrderItemNumber   |
| SystemModstamp               | dateTime            | ReturnOrderProduct | SystemModstamp          |
| TotalPrice                   | currency            | ReturnOrderProduct |                         |
| TotalLineAmountWithTax       | currency            | ReturnOrderProduct |                         |
| TotalTaxAmount               | currency            | ReturnOrderProduct |                         |
| TotalAdjustmentAmount        | currency            | ReturnOrderProduct |                         |
| TotalAdjustmentAmountWithTax | currency            | ReturnOrderProduct |                         |
| TotalAdjustmentTaxAmount     | currency            | ReturnOrderProduct |                         |
| TotalAmount                  | currency            | ReturnOrderProduct | RepaymentAmount         |
| TotalLineAmount              | currency            | ReturnOrderProduct |                         |
| TotalLineTaxAmount           | currency            | ReturnOrderProduct |                         |
| Description                  | textarea            | ReturnOrderProduct | Description             |
