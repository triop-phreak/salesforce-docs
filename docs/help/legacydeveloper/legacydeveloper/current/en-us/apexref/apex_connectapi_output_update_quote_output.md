---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 01df3ae31668453911d53f955d0d63939ffe7b3477e8e6b61e95202c3a8e3002
title: ConnectApi.UpdateQuoteOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_update_quote_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_update_quote_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b0d737cd07a685eeb46a0fbcdd83dc8b87d4ef356a7728aaa698f2af121e1b
description: Representation of the quote update response.
---
# ConnectApi.UpdateQuoteOutput

Representation of the quote update response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_error_response.htm "HTML (New Window)")\> | Detailed error message if the update quote operation was unsuccessful. | 67.0 |

#### See Also

- [updateQuote(webstoreId, quoteId, updateQuoteInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_updateQuote_2 "Initiate a quote renegotiation or decline a quote.")
- [ConnectApi.updateQuoteInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_update_quote.htm "Input representation for updating the quote status and optionally creating an associated note.")