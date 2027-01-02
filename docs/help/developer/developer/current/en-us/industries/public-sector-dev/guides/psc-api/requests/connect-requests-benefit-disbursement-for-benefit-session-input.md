---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa5c45bb537b74a99a77388c550f42d091a990194dd504ccf93c6ae0c0e7312
title: Benefit Disbursement for Benefit Session Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-benefit-disbursement-for-benefit-session-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-disbursement-for-benefit-session-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8016c48f5e1f65194da0b893e6ffa6ecef17dd34b58b01723b98c48796961fcf
products:
  - Public Sector
---

# Benefit Disbursement for Benefit Session Input

Input representation of a benefit disbursement.

## JSON Example


```nolang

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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actualCompletionDate`|String|Date the benefit was disbursed.|Required|58.0|
|`benefitCategory`|String|Category of the benefit.|Optional|58.0|
|`benefitSessionId`|String|ID of the benefit session record associated with the benefit disbursement.|Required|58.0|
|`description`|String|Description for the benefit disbursement.|Optional|58.0|
|`disbursementStatus`|String|Disbursement status of the benefit. Possible values are:<ul><li>`Absent`</li><li>`Completed`</li><li>`Enrolled`</li><li>`Excused`</li></ul>|Optional|58.0|
|`endDate`|String|Date the disbursement of the benefit ends.|Optional|58.0|
|`startDate`|String|Date the disbursement of the benefit starts.|Optional|58.0|

