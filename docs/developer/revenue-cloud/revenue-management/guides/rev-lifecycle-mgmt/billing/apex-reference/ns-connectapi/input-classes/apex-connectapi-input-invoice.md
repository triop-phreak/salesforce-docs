---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a99933555dc11ecfe65963f50921530fc98694de6b136a059a9ec463b02ceb6
title: ConnectApi.InvoiceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-invoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66c3c4992cadf35f7ea5996a9b09ea9e7ef94e09ee609c0e3b7132b98e537d5a
products:
  - Revenue Cloud
---

# ConnectApi.InvoiceInputRepresentation

Input representation of the details of the billing schedule.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`action`|`ConnectApi.InvoiceAction`|Type of invoice to be created.|Required|62.0|
|`billing​ScheduleIds`|List\<`String`>|List of billing schedule IDs that’s used to create the invoices. You can specify a maximum of 200 billing schedules.|Required|62.0|
|`correlation​Id`|String|Property that’s tagged against the published `InvoiceProcessedEvent` event, if specified.|Optional|62.0|
|`invoice​Date`|String|Stamping date of the invoice in ISO 8601 format.|Required|62.0|
|`target​Date`|String|Date in ISO 8601 format used to decide the billing periods that are included to create invoices.|Required|62.0|

action values:

-   `Draft`
-   `Posted`

