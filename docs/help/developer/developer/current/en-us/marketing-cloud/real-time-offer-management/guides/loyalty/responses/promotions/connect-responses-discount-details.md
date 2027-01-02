---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c03dc95a84541681a703920033ff8627e0014f3380bb8a74dd0d5260ba3a8c5
title: Discount Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-discount-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-discount-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c05135af35a0aa796da0ead1fe40a0e9367a054a0d64fddc038281b1b250675
products:
  - Marketing
---

# Discount Details

The details of the discount applied to a customer's cart.

## JSON example

This example shows a sample response.


```nolang
"discountsAppliedList": [
        {
          "discountType": "ProvideDiscount",
          "discountAmount": 15
        }
      ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`discountAmount`|Double|The discount amount provided to a customer.|Big, 65.0|65.0|
|`discountType`|String|The type of discount provided to a customer.|Big, 65.0|65.0|

