---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40da7536baded76804e4ea2061d94fe3395d17c224717ce9ddb96e7e029b664a
title: Line Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-line-item-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-line-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fff6aaa622871eb8cce1644212711a8bf91b46366e8201d10c4f808d5418949
products:
  - Revenue Cloud
---

# Line Item

Output representation of the details of the line item.

## JSON Example


```nolang
{
  "lineItems": [
    {
      "addresses": {
        "shipFrom": {
          "locationCode": "67890"
        },
        "shipTo": {
          "locationCode": "12345"
        },
        "soldTo": {
          "locationCode": "12345"
        }
      },
      "amountDetails": {
        "exemptAmount": 0,
        "taxAmount": 12.5,
        "totalAmount": 100,
        "totalAmountWithTax": 112.5
      },
      "effectiveDate": "2022-03-09T10:55:38.416Z",
      "lineNumber": "001xx000003HYEiAAO",
      "productCode": "Y0001",
      "quantity": 1,
      "taxCode": "TX0001",
      "taxes": [
        {
          "exemptAmount": 0,
          "exemptReason": "NoExemption",
          "imposition": {
            "type": "General"
          },
          "jurisdiction": {
            "country": "US",
            "id": "63000",
            "level": "CIT",
            "name": "SEATTLE",
            "region": "WA",
            "stateAssignedNo": "1726"
          },
          "rate": 12.5,
          "tax": 12.5,
          "taxId": "11000378132466",
          "taxableAmount": 100
        }
      ]
    }
  ]
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`addresses`|[Addresses](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-addresses-output.md)|Different types of addresses that are used for the transaction of the line item.|Big, 62.0|62.0|
|`amountDetails`|[Tax Amount Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-amount-details-output.md)|Details of the transaction amount and the taxes applicable for the line item.|Big, 62.0|62.0|
|`effectiveDate`|String|Date when the tax rules are applied on the line item.|Big, 62.0|62.0|
|`lineNumber`|String|Unique identifier of the line item.|Big, 62.0|62.0|
|`productCode`|String|Product code of the line item as defined by the tax engine.|Big, 62.0|62.0|
|`quantity`|Double|Quantity of the line item.|Big, 62.0|62.0|
|`taxCode`|String|Tax code of the line item according to the tax engine.|Big, 62.0|62.0|
|`taxes`|[Tax Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-details-output.md) []|Tax details of the line item.|Big, 62.0|62.0|

