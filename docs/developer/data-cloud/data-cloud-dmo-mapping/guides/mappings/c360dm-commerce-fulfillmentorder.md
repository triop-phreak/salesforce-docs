---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1679f50a8cc303f9719bfc297386a60a6324792c04245f4c66653c1da008b67
title: "Commerce: Fulfillment Order Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-fulfillmentorder.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-fulfillmentorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd18af65bac3b3ec0a930cc052b53b7855bb0173f9637f105875ad650804d74f
products:
  - Data 360
---
# Commerce: Fulfillment Order Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Fulfillment Order data is information about how a sales order is delivered to a customer and who delivers it. For example, the warehouse that fills an order and the required information about the process.

## DLO to DMO Mapping

These data mappings relate to the FulfillmentOrder object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                     | DLO Field Data Type | DMO              | DMO Field Name                   |
| ----------------------------- | ------------------- | ---------------- | -------------------------------- |
| Id                            | ID                  | FulfillmentOrder | id                               |
| AccountNumber                 | reference           | FulfillmentOrder | AccountId                        |
| BillToContactId               | reference           | FulfillmentOrder | BillToContactId                  |
| CurrencyIsoCode               | picklist            | FulfillmentOrder | CurrencyCode                     |
| DeliveryMethodId              | reference           | FulfillmentOrder | OrderDeliveryMethodId            |
| FulfilledToCountry            | string              | FulfillmentOrder | FufilledToCountryCodeId          |
| FulfilledToEmailAddress       | email               | FulfillmentOrder | FulfilledToEmailAddressId        |
| FulfilledToLatitude           | double              | FulfillmentOrder | FufilledToLatitudeCode           |
| FulfilledToLongitude          | double              | FulfillmentOrder | FufilledToLongitudeCode          |
| FulfilledToName               | string              | FulfillmentOrder | FulfilledToNm                    |
| FulfilledToPhone              | phone               | FulfillmentOrder | FulfilledToPhoneId               |
| FulfillmentOrderNumber        | string              | FulfillmentOrder | FulfillmentOrderNumber           |
| GrandTotalAmount              | currency            | FulfillmentOrder | GrandTotalAmount                 |
| IsReship                      | boolean             | FulfillmentOrder | isReship                         |
| IsSuspended                   | boolean             | FulfillmentOrder | isSuspended                      |
| ItemCount                     | double              | FulfillmentOrder | TotalItemCount                   |
| OrderSummaryId                | reference           | FulfillmentOrder | SalesOrderId?                    |
| Status                        | picklist            | FulfillmentOrder | FulfillmentStatusId              |
| StatusCategory                | picklist            | FulfillmentOrder | FulfillmentStatusCategoryId      |
| TaxLocaleType                 | picklist            | FulfillmentOrder | TaxationPolicyId                 |
| TotalAdjustmentAmount         | currency            | FulfillmentOrder | TotalAdjustmentAmount            |
| TotalAdjustmentAmtWithTax     |                     | FulfillmentOrder | TotalAdjustmentWithTaxAmount     |
| TotalAdjustmentTaxAmount      |                     | FulfillmentOrder | TotalAdjustmentTaxAmount         |
| TotalAmount                   | currency            | FulfillmentOrder | TotalAmount                      |
| TotalDeliveryAdjustAmount     | currency            | FulfillmentOrder | TotalDeliveryAdjAmount           |
| TotalDeliveryAdjustAmtWithTax | currency            | FulfillmentOrder | ATotalDeliveryAdjstWithTaxAmount |
| TotalDeliveryAdjustTaxAmount  | currency            | FulfillmentOrder | TotalDeliveryAdjTaxAmount        |
| TotalDeliveryAmount           | currency            | FulfillmentOrder | TotalDeliveryAmount              |
| TotalDeliveryAmtWithTax       | currency            | FulfillmentOrder | TotalDeliveryWithTaxAmount       |
| TotalDeliveryTaxAmount        | currency            | FulfillmentOrder | TotalDeliveryTaxAmount           |
| TotalProductAmount            | currency            | FulfillmentOrder | TotalProductAmount               |
| TotalProductAmtWithTax        | currency            | FulfillmentOrder | TotalProductWithTaxAmount        |
| TotalProductTaxAmount         | currency            | FulfillmentOrder | TotalProductTaxAmount            |
| TotalTaxAmount                | currency            | FulfillmentOrder | TotalTaxAmount                   |
| Type                          | picklist            | FulfillmentOrder | FulfillmentTypeId                |
| TypeCategory                  | picklist            | FulfillmentOrder | FulfillmentTypeCategoryId        |
| SystemModstamp                | dateTime            | FulfillmentOrder | SystemModstamp                   |
