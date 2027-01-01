---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2945665d45c2c753c4c7d46b1b644133f52477dafcfdc8792518ec8d9245012
title: Generate Rebate Payout Periods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-generate-rebate-payout-periods.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-generate-rebate-payout-periods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de11946843bd4f36e1f9a28248d31087e398c5e6c61c0732e6defa92bcc94581
products:
  - Sales Cloud
---

# Generate Rebate Payout Periods

Generate payout periods for a rebate program based on the frequency specified in the program.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/generateRebatePayoutPeriods`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`rebateProgramId`|ID|Required. The ID of the rebate program record for which you want to generate payout periods.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`rebateProgramPayoutPeriods`|string|The list of rebate program payout period IDs upserted if the request is successful.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[{"rebateProgramId":"0lcxx00004000002AAA"},
      {"rebateProgramId":"0lcxx00004000002AAA"}
   ]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
   "RebateProgramPayoutPeriodIds":["0ntxx00004000002AAA","0ntxx00004000002AAB"]
},{ 
   "errors":null,
   "isSuccess":true,
   "RebateProgramPayoutPeriodIds":["0ntxx00004000002AAA","0ntxx00004000002AAB"]
}
```

