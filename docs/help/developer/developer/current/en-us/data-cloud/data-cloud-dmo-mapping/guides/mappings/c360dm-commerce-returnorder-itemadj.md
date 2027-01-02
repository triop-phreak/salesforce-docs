---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77a9cec8d8f0445ee0af024915f1c9a433ee534993bcc5b6345509e03008c953
title: "Commerce: Return Order Item Adjustment Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-returnorder-itemadj.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-returnorder-itemadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f6d5685e80121ae5b8928b9ac6bad33ab562fe352b63c1e6d9e9cae0b371a9d
products:
  - Data 360
---
# Commerce: Return Order Item Adjustment Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Return Order Item Adjustment data is information about the change in price of the item in the return order product.

## DLO to DMO Mapping

These data mappings relate to the ReturnOrderItemAdjustment object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                    | DLO Data Field Type | DMO                               | DMO Field Name                     |
| ---------------------------- | ------------------- | --------------------------------- | ---------------------------------- |
| Id                           | ID                  | ReturnOrderProductPriceAdjustment | id                                 |
| CurrencyIsoCode              | picklist            | ReturnOrderProductPriceAdjustment | Currency                           |
| ReturnOrderLineItemId        | reference           | ReturnOrderProductPriceAdjustment | ReturnOrderItemId                  |
| OrderItemAdjustLineSummaryId | reference           | ReturnOrderProductPriceAdjustment | SalesOrderProductPriceAdjustmentId |
| Amount                       | currency            | ReturnOrderProductPriceAdjustment | AdjustmentAmount                   |
| TotalTaxAmount               | currency            | ReturnOrderProductPriceAdjustment | TotalTaxAmount                     |
| TotalAmtWithTax              | currency            | ReturnOrderProductPriceAdjustment | WithTaxTotalAmount                 |
| Description                  | textarea            | ReturnOrderProductPriceAdjustment | Description                        |
| SystemModstamp               | dateTime            | ReturnOrderProductPriceAdjustment | SystemModstamp                     |
