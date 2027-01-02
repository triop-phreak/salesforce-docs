---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e3aab6ed3fd86d0a10ef0deac5a7240e4fd6d1f8ac4f9b52463ad70aae0274e
title: Tax Amount Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-tax-amount-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-amount-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9c5e76804d3a19a5a3d8765ad7e8dc752be963b24640b3ab1b6f6e1cff1c41d
products:
  - Revenue Cloud
---

# Tax Amount Details

Output representation of the details of the tax amount.

## JSON Example


```nolang
{
    "exemptAmount": 0.0,
    "taxAmount": 12.5,
    "totalAmount": 100.0,
    "totalAmountWithTax": 112.5
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`exemptAmount`|Double|Amount exempted from taxation.|Big, 62.0|62.0|
|`taxAmount`|Double|Tax amount applicable to the transaction.|Big, 62.0|62.0|
|`totalAmount`|Double|Total amount without tax.|Big, 62.0|62.0|
|`totalAmount​WithTax`|Double|Total amount with tax. The `totalAmountWithTax` property value is the sum of the `taxAmount` and `totalAmount` property values.|Big, 62.0|62.0|

