---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a5979257eb0e2e54e4a64087fb625ca5c996e9b1e530c43dfb0ee93802912b94
title: productsReturnRate(pageParam, pageSize, products)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_2.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_2.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20de4b462f0ceccf5fae8d842ea0013ce810f3c46bb10d597b38034dc9c79195
description: Get a page of products and their return rates for a list of product IDs.
---
# productsReturnRate(pageParam, pageSize, products)

Get a page of products and their return rates for a list of product IDs.

## API Version

60.0

## Requires Chatter

No

## Signature

public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize, List<String\> products)

## Parameters

pageParam

Type: Integer

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as currentPageToken or nextPageToken. If you pass in null, the first page is returned.

pageSize

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in null, the default size is 25.

products

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String>

List of product IDs.

## Return Value

Type: ConnectApi.ProductReturnRateListOutputRepresentation