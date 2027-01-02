---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9679165ab3efb21bcafa397c731c0c68d7b73fc0ca703eae978365c0f391ff89
title: Filtered Qualified Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-filtered-qualified-products-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-filtered-qualified-products-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a05215f9d1277f3f99cb58113a0d1bebe767e79f5f87da9aa1b0ff56877d7d4b
products:
  - Life Sciences
---

# Filtered Qualified Products

Products from the request that qualify for the territory.

## JSON example


```nolang
{
  "isSuccess": true,
  "qualifiedProductIds": [
    "01txx0000006i7PAAQ",
    "01txx0000006i7QAAQ"
  ],
  "message": "Success"
}
```

This example returns Product2 IDs because the request filters on `Product2`. IDs such as `01txx0000006i7PAAQ` are Product2 IDs. IDs such as `1Kexx0000004C92CAE` are Life Science Marketable Product IDs. When `productFilter` is omitted, the response can include either type.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request was successful (true) or not (false).|Small, 64.0|64.0|
|`message`|String|The result of the request. Returns `Success` when the request succeeds, including when no products qualify. Returns the error message when the request fails.|Small, 64.0|64.0|
|`qualifiedProductIds`|String[]|The IDs of the requested products that qualify for the territory. When the request includes an account ID, products restricted for that account aren't included. The list can include Life Science Marketable Product IDs and Product2 IDs.|Small, 64.0|64.0|
