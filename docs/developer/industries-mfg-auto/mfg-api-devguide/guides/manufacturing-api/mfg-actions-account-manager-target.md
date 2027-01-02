---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d3e6738372f978c9262e2c4f58ba7259013a0148ae91fc0de9846ee282a273f
title: Update Account Manager Target Values Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actions-account-manager-target.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actions-account-manager-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81f811e99e694fba4b149ff1c8d29df555262975ac454767d0a443bb1d8eff35
products:
  - Manufacturing
---

# Update Account Manager Target Values Action

Update an account manager target’s assignment values when the target’s value changes. The update is made based on the parent's target value and percentage.

For more information about updating the assignment values of an account manager target, see [Use Manufacturing Actions in Flow Builder and Process Builder](https://help.salesforce.com/s/articleView?id=ind.admin_manufacturing_standard_invocable_actions.htm&type=5) in Salesforce Help.

This object is available in API version 49.0 and later for users with Manufacturing Cloud license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/updateAcctMgrTarget`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`entityId`|ID|Required. The ID of the account manager target record.|

## Usage

**Sample Request**

The following example shows how to update account manager target:


```nolang
{
“entityId”: “0gAT1000000006nMAA”
}

```

