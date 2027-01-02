---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f3c60c53feccc0a7a2baa2c5de0e075c06782ce894e5dd3fb02456547adb5e2
title: productsReturnRate(pageParam, pageSize, products)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-productsreturnrate-2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-productsreturnrate-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e8c404a9b8fadc943dbad045b6e1e1a43e0235559bf55631ee0369155fb1770
products:
  - Salesforce Platform
---

# `productsReturnRate(pageParam, pageSize, products)`

Get a page of products and their return rates for a list of product IDs.

## API Version

60.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize, List<String> products)`



## Parameters

- _pageParam_

    - : Type: Integer

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _products_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>

      List of product IDs.

## Return Value

Type: `ConnectApi.ProductReturnRateListOutputRepresentation`

