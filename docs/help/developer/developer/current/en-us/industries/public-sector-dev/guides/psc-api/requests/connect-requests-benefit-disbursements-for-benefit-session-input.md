---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a19a0963ba4f30ec0c8c84f431622f4c43a6f38ee754cceac0ec8608386a3d61
title: Benefit Disbursements for Benefit Session Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-benefit-disbursements-for-benefit-session-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-disbursements-for-benefit-session-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88f6ebf0b0254c83fcab53b8dce5ea5b1e977976d1927f0ab8464aa49d54483d
products:
  - Public Sector
---

# Benefit Disbursements for Benefit Session Input

Input representation of the request to create benefit disbursements for a benefit session.

## JSON Example


```nolang
{
  "benefitDisbursements": {
    "records": [
      {
        "actualCompletionDate": "02-12-2024",
        "benefitCategory": "Monetary",
        "benefitSessionId": "0nDDD0000000EVj2AM",
        "description": "This is a monetary benefit to be disbursed",
        "disbursementStatus": "Completed",
        "endDate": "15-03-2023",
        "startDate": "01-01-2022"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`benefitDisbursements`|[Benefit Disbursement for Benefit Session Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-disbursement-for-benefit-session-input.md)[]|Details of benefit disbursements to be created for a benefit session.|Required|58.0|

