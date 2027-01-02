---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1708acf17048acbfe3cf31a2cacb416a41c664ed770b38878b4a53df0829a8be
title: Insurance Quote Details (GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-quote-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-quote-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cdfcc2f1d33470e04af0dbd9c1f108df820666ae4704f3dfbb3046d01efe8d8
products:
  - Insurance
---

# Insurance Quote Details (GET, PATCH)

Get or update quote details by the specified quote ID.

You can get the desired quote details by using the filter and non-filter request parameters. Use the term `filter` to differentiate between the filter and non-filter parameters. See, Resource example.

**note:** A filter parameter is used to show the results that match a certain criteria, for example `ProductSpec=InsuredItem` shows the quote details for the insured item only. A non-filter parameter controls the behavior or format of the response, for example `returnChildrenNodes=true` shows the child nodes of the `SalesTransactionItem`. In the default context definition, a `SalesTransactionItem` in context represents a `QuoteLineItem`.

These are the operators that are supported to filter the results.

-   `eq`—Equal
-   `ne`—Not equal
-   `lt`—Less than
-   `lte`—Less than or equal to
-   `gt`—Greater than
-   `gte`—Greater than or equal to

## Resource

`{quoteId}` is a placeholder.


```nolang
/connect/insurance/quotes/{quoteId}
```


```nolang
/connect/insurance/quotes/{quoteId}?contextId=[value]filter[field1][operator1]=[value1]&filter[field2][operator2]=[value2]&key1=value1&includeClause=true
```

The `field1` parameter refers to the `ProductSpec` filter parameter, and the `field2` parameter refers to the valid context attribute of `SalesTransactionItem` in the target context definition. You can add multiple filter and non-filter parameters to get the desired result.

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/quotes/0Q0DR0000000xFw0AI
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/quotes/0Q0DR0000000xFw0AI?contextId=0000000i18tq18g002917545349255616564529f415d45c4b1b1ea08747a2195&filter[ProductSpec][eq]=InsuredItem&filter[DYN__Auto_Value][gt]=60000&returnChildrenNodes=true&includeClause=true
```

## Available Version

63.0

## HTTP Methods

GET, PATCH

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`connectDynamicParameters`|Map\<String,String>|Specify these filter and non-filter request parameters to get the desired results.<br/> <ul><li>`contextId`—Non-filter parameter to get the quote details for the specified context ID.</li><li>`ProductSpec`—Filter parameter to get the quote details for the specified product spec. Valid values are:<ul><li>Coverage</li><li>InsuredItem</li><li>InsuredParty</li><li>Product</li></ul></li><li>`returnChildrenNodes`—Non-filter parameter that retrieves all the `SalesTransactionItems` in the hierarchy, starting from each matching `SalesTransactionItem` and includes all child nodes.<br/>Use the `returnChildrenNodes` parameter with filter parameters.</li><li>`includeClause`—Non-filter parameter that includes the associated product clauses of the `SalesTransactionItems` in the response body.<br/>Use the `includeClause` parameter with filter parameters.</li></ul>|Optional|63.0|

## Response Body for GET

[Get Quote](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-get-quote-output.md)

## Request Body for PATCH


[Insurance Quote Patch Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-quote-patch-input.md)

## Response Body for PATCH

[Insurance Quote](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-quote-output.md)

