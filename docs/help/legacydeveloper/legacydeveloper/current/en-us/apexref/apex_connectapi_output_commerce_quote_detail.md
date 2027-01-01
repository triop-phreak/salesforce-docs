---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: eb3ef5eccbf67f26e631db380169b1998592d08e6af5d4180f3cd1358e2834dc
title: ConnectApi.CommerceQuoteDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_quote_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ed68810be974a113201421693a67af51301329ba7f764b77158ea3bbb4916bb
description: Representation of quote details response.
---
# ConnectApi.CommerceQuoteDetail

Representation of quote details response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_error_response.htm "HTML (New Window)")\> | Detailed error message if the operation was unsuccessful. | 66.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordFieldRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_recordField.htm "HTML (New Window)")\> | Record field containing the quote field details. | 66.0 |
| id | String | ID of the quote. | 66.0 |
| lineItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.CommerceQuoteLineItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_line_item.htm "Representation of the quote line item summary lookup.")\> | List of quote line items. | 66.0 |
| notes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.CommerceNote](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_note.htm "Representation for Note")\> | List of notes exchanged between the buyer and the sales representative. | 66.0 |
| quoteNumber | String | Quote reference number of the quote. | 66.0 |
| status | String | Status of the quote. | 66.0 |

#### See Also

- [getQuoteDetail(webstoreId, quoteId, effectiveAccountId, fields)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_getQuoteDetail_1 "Get quote details associated with a specified account.")