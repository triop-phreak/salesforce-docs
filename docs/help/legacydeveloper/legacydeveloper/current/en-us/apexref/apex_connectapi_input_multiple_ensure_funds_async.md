---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b9245e0cc01ee347e5f2537afb1a396a0e8d71ba6154db6f67c507ee1f958c92
title: ConnectApi.MultipleEnsureFundsAsyncInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_multiple_ensure_funds_async.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_multiple_ensure_funds_async.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9527beffa4711a740b19ac064512cd2430ab1a362a36d2c05f78aa7449342eb9
description: List of Invoices and the associated OrderSummaries.
---
# ConnectApi.MultipleEnsureFundsAsyncInputRepresentation

List of Invoices and the associated OrderSummaries.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| asyncInputs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​InnerEnsureFunds​AsyncInput​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_inner_ensure_funds_async.htm "ID of an Invoice and ID of the associated OrderSummary.")\> | List of Invoices to ensure funds for and the associated OrderSummaries. | Required | 56.0 |

#### See Also

- [multipleEnsureFundsAsync(multipleEnsureFundsInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OrderSummary_static_methods.htm#apex_ConnectAPI_OrderSummary_multipleEnsureFundsAsync_1 "Ensure and apply funds for one or more Invoices. If needed, capture authorized funds by sending a request to a payment provider. This method inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and do not affect the background operation status.")