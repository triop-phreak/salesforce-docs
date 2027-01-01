---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8299be0b5cd69b491704121210f084f428eb7088506a19988d2c0f5e75c59712
title: productsReturnRate(pageParam, pageSize)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_1.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_1.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf7d360241d74684b9c96dca6c061888352919bbbc176a3218fd7d37a75f912f
description: Get a page of products and their return rates.
---
# productsReturnRate(pageParam, pageSize)

Get a page of products and their return rates.

## API Version

59.0

## Requires Chatter

No

## Signature

public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize)

## Parameters

pageParam

Type: Integer

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as currentPageToken or nextPageToken. If you pass in null, the first page is returned.

pageSize

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in null, the default size is 25.

## Return Value

Type: ConnectApi.ProductReturnRateListOutputRepresentation