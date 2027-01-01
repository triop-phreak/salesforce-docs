---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f053c586c5938c71d8ddc74b0f3c7ff9104aa6c55c5ebf93963dfd83393879
title: Program Rebate Type Validation Results Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/business-apis/responses/connect-responses-program-rebate-type-validation-results-response.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-program-rebate-type-validation-results-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8651cbabdcc3dc83b9470f89da8ef99537e806e3759d5d149ab1ba052d0b2b8e
products:
  - Sales Cloud
---

# Program Rebate Type Validation Results Response

Represents the results details for program rebate type setup validation.

## JSON Example

```nolang
{
  "results": [
    {
      "setupWarningDescription": "The payout period isn’t entirely within the effective dates of the Program Rebate Type Benefit. Update the effective dates and try again.",
      "setupWarningResults": [
        "Tier 1: April FY 2025"
      ],
      "setupWarningType": "BENEFIT_PAYOUT_PERIOD_MISMATCH"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`setupWarningDescription`|String|A description of the identified setup issue.|Big, 65.0|65.0|
|`setupWarningResults`|String[]|The records or configurations impacted by the setup issue.|Big, 65.0|65.0|
|`setupWarningType`|String|The type of configuration or data-related issue identified in the setup.|Big, 65.0|65.0|

