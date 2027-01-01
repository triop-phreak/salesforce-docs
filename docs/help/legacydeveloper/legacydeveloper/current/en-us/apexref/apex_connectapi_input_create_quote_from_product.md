---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6400e5c669dd804101a842c1d644a4ec4748a66c74a6feb325ef5bb603935d1f
title: ConnectApi.CreateQuoteFromProductInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_create_quote_from_product.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_create_quote_from_product.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf23192c6c8326322e782326aa23bdb21086418baf3fb91fbf539b2c35499dd9
description: Input representation for creating a quote from a product.
---
# ConnectApi.CreateQuoteFromProductInput

Input representation for creating a quote from a product.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| additionalFields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | Key-value pairs for quote entity fields, including both standard and custom fields, used to set additional quote properties during creation. | Required | 67.0 |
| comments | String | Buyer-provided comments when requesting a quote, including special requests, bulk pricing inquiries, or additional notes. | Optional | 67.0 |
| contextDefinitionName | String | Context definition name for Revenue Cloud (RLM) when requesting a quote. | Optional | 67.0 |
| quantity | String | Quantity of the product to include in the quote. | Required | 67.0 |

#### See Also

- [createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_createQuoteFromProduct_1 "Create a quote from a product.")
- [ConnectApi.CreateQuoteFromProductOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_create_quote_from_product_output.htm "Representation of the response for creating a quote from a product.")