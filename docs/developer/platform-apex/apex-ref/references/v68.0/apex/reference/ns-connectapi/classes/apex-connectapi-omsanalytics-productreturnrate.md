---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b31d110b9883f7713a87446c785260aafc1b4f28ddec03c9ec6b4062ef1ac05d
title: productsReturnRate(pageParam, pageSize)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-productreturnrate.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-productreturnrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa887f6b3d2d34b117e87fe1a9199cfda8480050f267fb37514a31004ad5b04e
products:
  - Salesforce Platform
---

# `productsReturnRate(pageParam, pageSize)`

Gets pages of data showing the return rates of products that are calculated by the Customer Data Platform. Return data is paginated in descending order.

## API Version

59.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize)`

## Parameters

- _page_

    - : Type: String

      The page number for the list of products. Starts at 0.

- _products_

    - : Type: List )String)

      A list of IDs to fetch details for.

- _pageSize_

    - : Type: List )Integer)

      The number of products that are returned on each page.

## Return Value

Type: [ConnectApi.ProductReturnRateListOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-return-rate-list-output.md)

## Example

`ConnectApi.ProductReturnRateListOutputRepresentation output = ConnectApi.OMSAnalytics.productsReturnRate(page, pageSize);`

