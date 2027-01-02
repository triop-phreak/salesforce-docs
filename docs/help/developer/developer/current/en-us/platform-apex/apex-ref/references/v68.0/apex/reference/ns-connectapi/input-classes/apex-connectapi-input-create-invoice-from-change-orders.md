---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb9186ecabb0513718591a3570650410145248f72264e28c97cc7f0987b240ba
title: ConnectApi.CreateInvoiceFromChangeOrdersInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-invoice-from-change-orders.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-invoice-from-change-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5070f3e2435e7f75407248cb32e9f766cefb879162a0eab66527bb2e0007b7e1
products:
  - Salesforce Platform
---

# ConnectApi.CreateInvoiceFromChangeOrdersInputRepresentation

OrderSummary and associated change orders to create Invoices for.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeOrderIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of IDs of change orders to create Invoices for.|Required|56.0|
|`orderSummaryId`|String|ID of the associated Order Summary.|Required|56.0|

**See Also**  


-   [createMultipleInvoices(invoicesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createmultipleinvoicesinvoicesinput)
-   [ConnectApi.CreateMultipleInvoicesFromChangeOrdersInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-create-multiple-invoices-from-change-orders.md)

