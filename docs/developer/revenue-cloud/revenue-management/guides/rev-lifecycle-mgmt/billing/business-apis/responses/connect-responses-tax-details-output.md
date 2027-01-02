---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90268b79ab75468e0d016ed8b13ac68ab2a3ff79d39511cdadda08a331efbe81
title: Tax Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-tax-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 292d7a1e3b38d44f129b5e93c00a4ee1da9e8497eff65ca707034f5c41f62c61
products:
  - Revenue Cloud
---

# Tax Details

Output representation of the tax details for each line item.

## JSON Example


```nolang
{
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`exemptAmount`|Double|Amount exempted from taxation for the line item.|Big, 62.0|62.0|
|`exemptReason`|String|Reason for the tax exemption.|Big, 62.0|62.0|
|`imposition`|[Tax Imposition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-imposition-output.md)|Tax imposition details applicable to the line item.|Big, 62.0|62.0|
|`jurisdiction`|[Tax Jurisdiction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-jurisdiction-output.md)|Details of the tax jurisdiction.|Big, 62.0|62.0|
|`rate`|Double|Tax rate applied to the taxable amount to calculate the tax.|Big, 62.0|62.0|
|`tax`|Double|Actual amount of tax that’s applicable to the line item.|Big, 62.0|62.0|
|`taxId`|String|Unique identifier such as a code or a number that’s assigned to a specific tax. This value helps users identify which type of tax is applied.|Big, 62.0|62.0|
|`taxableAmount`|Double|Total amount of the line item that’s eligible for taxation.|Big, 62.0|62.0|

