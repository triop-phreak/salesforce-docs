---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0536eb98a99081f9eee89d8c76c2c9a9519f93b397e9a3e6222017de7bfbeeca
title: ConnectApi.CreateMultipleInvoicesFromChangeOrdersInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-multiple-invoices-from-change-orders.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-multiple-invoices-from-change-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d15d39f9495d56357f1803f78f630cf351f4e884733274a282d3b8b7e533d09
products:
  - Salesforce Platform
---

# ConnectApi.CreateMultipleInvoicesFromChangeOrdersInputRepresentation

Data about the change orders to create Invoices for.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`invoicesFrom​ChangeOrders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CreateInvoiceFrom​ChangeOrders​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-invoice-from-change-orders.md)>|List of OrderSummary IDs with the IDs of the associated change orders to create Invoices for. Each entry in the list generates one invoice, which combines the change orders in that entry.|Required|56.0|

**See Also**  


-   [createMultipleInvoices(invoicesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createmultipleinvoicesinvoicesinput)

