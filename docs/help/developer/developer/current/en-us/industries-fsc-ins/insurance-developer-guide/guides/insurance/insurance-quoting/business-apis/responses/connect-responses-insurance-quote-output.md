---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d8e8be63315b0bfa747fb30195cc9e49125268e2d2bf4d22a070087f1d80891
title: Insurance Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-quote-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-quote-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21a2d6c0177800e3bf5d367f878e2d655d1ac29047e54dfada779142c10e3bd7
products:
  - Insurance
---

# Insurance Quote

Output representation of the details of the insurance quote.

## JSON Example


```nolang
{
    "quoteId" : "0Q0xx0000004E2mCAE",
    "contextId" : "98977d60d58a614485280fe430afded87290baa9a6ad6bfec889df75ef11008e"
    "errors" : [],
    "success" : true
 }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`configMessages`|[Insurance Configurator Message](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-config-message-output.md)[]|List of insurance quote configurator messages.|Small, 63.0|63.0|
|`contextId`|String|ID of the context.|Small, 63.0|63.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.252.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`quoteDetails`|Map\<String, Object>|Details of the insurance quote.|Small, 63.0|63.0|
|`quoteId`|String|ID of the quote.|Small, 63.0|63.0|
|`success`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`). |Small, 63.0|63.0|

