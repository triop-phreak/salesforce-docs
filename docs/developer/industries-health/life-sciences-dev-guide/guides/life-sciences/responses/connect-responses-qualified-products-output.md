---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59706a3ce5d6ac38b0bf1ff99d68b3287218f2998eba0b19b3b9577068c5adae
title: Qualified Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-qualified-products-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-qualified-products-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b68a86543e365faf4d6aa14e36d561b1a883e04b09456707461eb67c851e660e
products:
  - Life Sciences
---

# Qualified Products

Products that qualify for a territory, and the products that qualify for each account.

## JSON example


```nolang
{
  "isSuccess": true,
  "qualifiedProductIds": [
    "1Kexx0000004C92CAE",
    "1Kexx0000004CAeCAM"
  ],
  "qualifiedAccountProductIds": [
    {
      "accountId": "001xx000003GZ9bAAG",
      "productIds": [
        "1Kexx0000004C92CAE",
        "1Kexx0000004CAeCAM"
      ]
    },
    {
      "accountId": "001xx000003GZBDAA4",
      "productIds": [
        "1Kexx0000004C92CAE",
        "1Kexx0000004CAeCAM"
      ]
    }
  ],
  "message": "Success",
  "hasMoreRecords": true
}
```

Product IDs in the response can be Life Science Marketable Product IDs or Product2 IDs. IDs such as `1Kexx0000004C92CAE` are Life Science Marketable Product IDs. IDs such as `01txx0000006i7PAAQ` are Product2 IDs.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMoreRecords`|Boolean|Indicates whether more than 4,000 products qualify for the territory (true) or not (false). The response includes at most 4,000 product IDs. Products beyond that limit aren't returned.|Small, 64.0|64.0|
|`isSuccess`|Boolean|Indicates whether the request was successful (true) or not (false).|Small, 64.0|64.0|
|`message`|String|The result of the request. Returns `Success` when the request succeeds, including when no products qualify. Returns the error message when the request fails.|Small, 64.0|64.0|
|`qualifiedAccountProductIds`|[Qualified Account Products](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-qualified-account-products-output.md)[]|The accounts passed in the request and the products that qualify for each account. Account restrictions are applied to the product IDs in each entry.|Small, 64.0|64.0|
|`qualifiedProductIds`|String[]|The IDs of the products that qualify for the territory. Account restrictions aren't applied to this list. The list can include Life Science Marketable Product IDs and Product2 IDs.|Small, 64.0|64.0|
