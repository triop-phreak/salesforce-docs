---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 15965c11a50979954b64dc27812293f73a388a4f8f6cdcd00907d7045eb4468b
title: ConnectApi.CommerceQuoteCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_quote_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a78a199894f694d64da478ee4ab00de2ce71ae43e91894c082197faf862cac4
description: Representation of quotes associated to an account.
---
# ConnectApi.CommerceQuoteCollection

Representation of quotes associated to an account.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| count | Integer | Number of quotes in the current page. | 66.0 |
| currentPageToken | String | Token identifying the current page. | 66.0 |
| currentPageUrl | String | URL identifying the current page. | 66.0 |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_error_response.htm "HTML (New Window)")\> | Detailed error message if the retreive quotes operation was unsuccessful. | 66.0 |
| nextPageToken | String | Token identifying the next page. | 66.0 |
| nextPageUrl | String | URL identifying the next page. | 66.0 |
| previousPageToken | String | Token identifying the previous page. | 66.0 |
| previousPageUrl | String | URL identifying the previous page. | 66.0 |
| quotes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.CommerceQuoteDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_with_product_detail.htm "Representation for Quote basic details")\> | Collection of quotes associated with an user account. | 66.0 |

#### See Also

- [getQuotes(webstoreId, effectiveAccountId, fields, sortParam, pageSize, pageToken, earliestDate, latestDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_getQuotes_1 "Get all quotes associated with a specified account.")