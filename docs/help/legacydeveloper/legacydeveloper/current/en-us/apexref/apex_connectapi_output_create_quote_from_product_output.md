---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 09e653261f5bc167e62b7c1419ae70a99dec910f39f41db867c1d637127bf3f7
title: ConnectApi.CreateQuoteFromProductOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_create_quote_from_product_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_create_quote_from_product_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5adeb2badc5e2d3ac6401d5b994b6818f4df5315e33b181da46742cd39255f5
description: Representation of the response for creating a quote from a product.
---
# ConnectApi.CreateQuoteFromProductOutput

Representation of the response for creating a quote from a product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.QuoteError](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_quote_error_output.htm "Error representation.")\> | Detailed error message if the create quote from product operation was unsuccessful. | 67.0 |
| quoteId | String | ID of the quote created upon a successful request. | 67.0 |

#### See Also

- [createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_createQuoteFromProduct_1 "Create a quote from a product.")
- [ConnectApi.CreateQuoteFromProductInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_create_quote_from_product.htm "Input representation for creating a quote from a product.")