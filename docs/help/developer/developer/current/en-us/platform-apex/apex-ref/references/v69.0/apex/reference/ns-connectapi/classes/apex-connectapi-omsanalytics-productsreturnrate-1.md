---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 264a9fcddbcc7730840f270a282e6ce8d67c979e2771e2a36243051fdf7a054b
title: productsReturnRate(pageParam, pageSize)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-productsreturnrate-1.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-productsreturnrate-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c282958ddaf4dea235c54c91d0e32e104c5cc092287bf2b3409403bc0e1b0a0
products:
  - Salesforce Platform
---

# `productsReturnRate(pageParam, pageSize)`

Get a page of products and their return rates.

## API Version

59.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize)`



## Parameters

- _pageParam_

    - : Type: Integer

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

## Return Value

Type: `ConnectApi.ProductReturnRateListOutputRepresentation`

