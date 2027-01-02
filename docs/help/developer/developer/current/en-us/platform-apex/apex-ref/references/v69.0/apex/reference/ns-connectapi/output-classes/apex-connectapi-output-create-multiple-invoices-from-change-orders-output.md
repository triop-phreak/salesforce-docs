---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eace95dc8b92668654dd6a9d81243b1e24f009a6a3296c92291e10a8967f5d4
title: ConnectApi.CreateMultipleInvoicesFromChangeOrdersOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-create-multiple-invoices-from-change-orders-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-multiple-invoices-from-change-orders-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3469ea0ad4960da39aa36b7d2c00f6003f2c2be86989d39a476354b7a0ce940c
products:
  - Salesforce Platform
---

# ConnectApi.CreateMultipleInvoicesFromChangeOrdersOutputRepresentation

List of lists of invoices created from change orders for fees.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`invoices`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ChangeOrdersInvoice​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-orders-invoice-output.md)>|List of IDs of invoices created from change orders for fees. Include these invoice IDs when calling Ensure Refunds for the return that the fees applied to.|56.0|

**See Also**  


-   [createMultipleInvoices(invoicesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createmultipleinvoicesinvoicesinput)

