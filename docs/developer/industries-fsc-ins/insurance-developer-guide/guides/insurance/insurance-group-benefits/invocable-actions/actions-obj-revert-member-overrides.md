---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d96f0b5f6ee9f15f03d7876189433bfc5e86abce52511076ec338b4ee80a2f35
title: Revert Member Overrides Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-revert-member-overrides.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-revert-member-overrides.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60fe195c2147cee2ae4e0cac41391320510cc249b5f521ed380d987e8c41ace1
products:
  - Insurance
---

# Revert Member Overrides Action

Revert all overrides for a member under a root quote line item and restore the member details to the default configuration of the group class.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/revertMemberOverrides`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`memberId`|string|Required. ID of the GroupCensusMember whose bespoke overrides are reverted.|
|`rootQliId`|string|Required. ID of the root plan QuoteLineItem whose member overrides are reverted.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resultMessage`|string|Message describing the result of the revert operation.|

## Example

**POST**

This sample request is for the Revert Member Overrides action.


```nolang
{
  "inputs": [
    {
      "memberId": "0r6xx000000001aEAA",
      "rootQliId": "0QLxx0000004CtoCAE"
    }
  ]
}
```

This sample response is for the Revert Member Overrides action.


```nolang
[
  {
    "actionName": "revertMemberOverrides",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "resultMessage": "The operation succeeded successfully."
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

