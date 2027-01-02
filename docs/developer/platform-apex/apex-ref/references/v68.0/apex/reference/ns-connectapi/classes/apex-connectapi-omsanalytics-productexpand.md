---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c7fcb06565661be4f6866543c56edcae8da8cdef43670d8fb024dc9beeb1fc
title: productsExpand(scope, products, expand)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-productexpand.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-productexpand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53fed9e8ec898e16ce6b0af3bd54372dc6bb81e9c8591896969aec2decf3b892
products:
  - Salesforce Platform
---

# `productsExpand(scope, products, expand)`

Fetches expanded details of a product that aren’t found in the sObject. The expanded variable fields, such as return reasons, are added as output. This method supports an extensibility framework that lets the context user override the existing implementation so they can fetch the data from third-party apps. The application doesn’t require two separate APIs to get return reasons.

## API Version

59.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ProductsListOutputRepresentation productsExpand(String scope, List<String> products, List<ConnectApi.ProductExpandType> expand)`

## Parameters

- _scope_

    - : Type: String

      The scope for the extensibility framework. Requires a web store ID.

- _products_

    - : Type: List (String)

      A list of IDs to fetch details for.

- _expand_

    - : Type: List (String)

      Output representation for expand feature.

## Return Value

Type: [`ConnectApi.ProductsListOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-list.md)

## Example


```apex
String scope = 'webstoreId eq ' + ws.Id;
        ConnectApi.ProductsListOutputRepresentation output = ConnectApi.OMSAnalytics.productsExpand(scope, productIds, new List <ConnectApi.ProductExpandType> {
        ConnectApi.ProductExpandType.ReturnReasons
        });
```

