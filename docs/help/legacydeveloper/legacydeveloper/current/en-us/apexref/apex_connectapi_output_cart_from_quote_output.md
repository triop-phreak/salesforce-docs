---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d7283c0e311b75f8f7e0c8f1b5dc0742533cef37ca90ad60eb2a02c98491c31e
title: ConnectApi.CartFromQuoteOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_from_quote_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_from_quote_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225ea0b5ea965550f058e10ef14b319a32349260519cfbb8107b8d0bb63a4696
description: Representation of the response for creating a cart from a quote.
---
# ConnectApi.CartFromQuoteOutput

Representation of the response for creating a cart from a quote.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartId | String | ID of the cart created from the quote. | 67.0 |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[​ConnectApi.QuoteError](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_quote_error_output.htm "Error representation.")\> | Detailed error message if the create cart from a quote operation was unsuccessful. | 67.0 |