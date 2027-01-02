---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95f67d0972b37007b47fd710b01c7bc7741ebf88e1fa3c4b0b3baf976a75eacb
title: ConnectApi.InvoiceRecoveryResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-invoice-recovery-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-invoice-recovery-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 228cc775092ded6b0d1c4b04e13e563065f89dca28f2d117b2d008cae9e744e7
products:
  - Revenue Cloud
---

# ConnectApi.InvoiceRecoveryResult

Output representation of the details of the recovered invoice and billing schedules.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`billing​Schedules`|List\<[ConnectApi.BillingScheduleRecoveryResult](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-billing-schedule-recovery-output.md)>|Billing schedules associated with this invoice.|62.0|
|`invoice​Errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the invoice recovery.|62.0|
|`invoice​Id`|String|ID of the recovered invoice.|62.0|
|`invoice​Status`|String|Flag that indicates the invoice status.|62.0|
|`success`|Boolean|Indicates whether the overall transaction was successful or not (`true`) or not (`false`).|62.0|

