---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: de6420313274d20223501f006a591a578329419a4e20cec2df91fe44726f54f0
title: ConnectApi.CreateQuoteFromCartOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_create_quote_from_cart_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_create_quote_from_cart_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b09c005e767ae139492ec6eed5c225c6a657e2b0de988d34616ff42194298054
description: Representation of the response for creating a quote from a cart.
---
# ConnectApi.CreateQuoteFromCartOutput

Representation of the response for creating a quote from a cart.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[​ConnectApi.QuoteError](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_quote_error_output.htm "Error representation.")\> | Detailed error message if the create quote from a cart operation was unsuccessful. | 66.0 |
| quoteId | String | ID of the quote created from the cart. | 66.0 |

#### See Also

- [createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceCart_static_methods.htm#apex_ConnectAPI_CommerceCart_createQuoteFromCart_1 "Create a new quote from an active cart by converting cart items into quote line items.")
- [ConnectApi.CreateQuoteFromCartInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_create_quote_from_cart.htm "Input representation for creating a quote from a cart.")