---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 37d5d02731cc450b53c00724d51a1c11748c8ea4c9f312be6f469991a1a6877b
title: productsReturnRate(pageParam, pageSize)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_productReturnRate.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productReturnRate.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e8b35d6a925a99998c3481f2d0e6b65a217361832f07e73a776487eed3dd55f
description: Gets pages of data showing the return rates of products that are calculated by the Customer Data Platform. Return data is paginated in descending order.
---
# productsReturnRate(pageParam, pageSize)

Gets pages of data showing the return rates of products that are calculated by the Customer Data Platform. Return data is paginated in descending order.

## API Version

59.0

## Requires Chatter

No

## Signature

public static ConnectApi.ProductReturnRateListOutputRepresentation productsReturnRate(Integer pageParam, Integer pageSize)

## Parameters

page

Type: String

The page number for the list of products. Starts at 0.

products

Type: List )String)

A list of IDs to fetch details for.

pageSize

Type: List )Integer)

The number of products that are returned on each page.

## Return Value

Type: [ConnectApi.ProductReturnRateListOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_return_rate_list_output.htm "Products with corresponding return rates.")

## Example

ConnectApi.ProductReturnRateListOutputRepresentation output = ConnectApi.OMSAnalytics.productsReturnRate(page, pageSize);