---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb6be48094ae173588ce6b05616487c2871837da7d018f0dc9e4a198caf75297
title: Get Benefit and Calculate Rebate Amount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-get-benefit-and-cal-rebate-amt.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-get-benefit-and-cal-rebate-amt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91ed7e4a6a3d0f0b81337784107be03ef6e3eaec72b8a4be211ff6f548f1d909
products:
  - Sales Cloud
---

# Get Benefit and Calculate Rebate Amount

Get the details benefits and optionally calculate the rebate amount for the specified aggregate record.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getBenefitAndCalculateRebateAmount`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`aggregateId`|ID|Required. The ID of the aggregate record for which you want to calculate the rebate amount.|
|`payoutMemberFieldName`|ID|The name of the field that contains the rebate program member ID for which to perform the payout calculations.|
|`skipRebateCalc`|Boolean|Indicates whether to skip calculation of the rebate amount.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`accuralRate`|Double|The accrual rate if the request is successful.|
|`accruedAmount`|Double|The accrued amount calculated if the request is successful.|
|`aggregateId`|ID|The ID of the aggregate record for which you want to calculate the rebate amount.|
|`benefitId`|ID|The ID of the applied Program Rebate Type Benefit record if the request is successful.|
|`payoutMemberFieldName`|String|The name of the field that contains the rebate program member ID for which to perform the payout calculations.|
|`qualifyingBenefits`|string|The comma-separated list of IDs of the qualified Program Rebate Type Benefit records if the request is successful.|
|`rebateAmount`|double|The rebate amount calculated if the request is successful.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[
      {"AggregateId": "a00xx000000cCtxAAE",
      "SkipRebateCalc": false},
      {"AggregateId": "a00xx000000cCvZAAU",
      "SkipRebateCalc": false},
      {"AggregateId": "a00xx000000cCxBAAU",
      "SkipRebateCalc": false}
   ]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
      "AggregateId":"0ntxx00004000002AAA",
      "BenefitId":"0ntxx00004000002AAA",
      "RebateAmount":"2000"
   }
}
```

