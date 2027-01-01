---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c5758a182ffed913434fe0f20d7ee9e0c7dcc44551348d1b3c67613cd9a34d7
title: Upsert Custom Rebate Payout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-upsert-custom-rebate-payout.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-upsert-custom-rebate-payout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2dbc7991016c813b56ef1415f8531a26e184c884b71e9a27e3454d8f61d9b31
products:
  - Sales Cloud
---

# Upsert Custom Rebate Payout

Upsert the custom calculated rebate payout for a specified aggregate record.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/upsertCustomRebatePayout`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accuralRate`|Double|The accrual rate used to calculate the accrued amount for the generated program rebate type payout source record.|
|`accruedAmount`|Double|The accrued amount calculated for the generated program rebate type payout source record.|
|`aggregateId`|ID|Required. The ID of the aggregate record for which you want to upsert the rebate payout.|
|`benefitId`|ID|The ID of the qualified program rebate type benefit record for which you want to upsert the rebate payout.|
|`payoutMemberFieldName`|String|The name of the field that contains the rebate program member ID for which to perform the payout calculations.|
|`rebateAmount`|double|Required. The rebate amount for which you want to upsert the rebate payout.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`programRebateTypePayoutSourceId`|ID|The ID of the program rebate type payout source record, which is generated after the request is successful.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[{
      "AggregateId":"0lcxx00004000002AAA",
      "BenefitId":"0htxx00004000002AAA",
      "RebateAmount":"2000"
   }]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
      "programRebateTypePayoutSourceId":"0ntxx00004000002AAA",
   }
}
```

