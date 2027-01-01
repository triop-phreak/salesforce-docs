---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a209cae44dd98d6828489ca0c03c7eea2c0599393c7d1ab3e3f5001e21c7fc69
title: Calculate Rebate Amount and Upsert Payout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-cal-rebate-amt-and-upsert-payout.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-cal-rebate-amt-and-upsert-payout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac3a32d1d492f59ff3cdbe0004e4f1d4fb3dc54ff9f05b06413fe43e482db15c
products:
  - Sales Cloud
---

# Calculate Rebate Amount and Upsert Payout

Calculate the rebate amount and upsert the rebate payout for the specified aggregate record.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/calculateRebateAmountAndUpsertPayout`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`aggregateId`|ID|Required. The ID of the aggregate record for which you want to calculate the rebate amount and upsert the rebate payout.|
|`payoutMemberFieldName`|String|The name of the field that contains the rebate program member ID for which to perform the payout calculations.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`programRebateTypePayoutSourceId`|ID|The ID of the program rebate type payout source record, which is generated if the request is successful.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[
      {"aggregateId":"a00xx000000cCtxAAE"},
      {"aggregateId":"a00xx000000cCvZAAU"},
      {"aggregateId":"a00xx000000cCxBAAU"}
   ]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
      "programRebateTypePayoutSourceId":"0ntxx00004000002AAA"
   }
}
```

