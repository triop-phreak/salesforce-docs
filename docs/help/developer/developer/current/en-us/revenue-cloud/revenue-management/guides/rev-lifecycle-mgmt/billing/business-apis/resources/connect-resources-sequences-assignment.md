---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1c5a5a22ea87cc981fa1e7ef9f744ab48130cba13a79d0cba022aed230945b7
title: Sequence Assignment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-sequences-assignment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-sequences-assignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a534c3610456a6eadca978b040e8642e5c9ba6d6cbe8967cdf123e74763252
products:
  - Revenue Cloud
---

# Sequence Assignment (POST)

Assign sequence pattern values to objects based on the configured sequence policy.

## Special Access Rules

You need the Billing Admin permission set to use this API.

## Resource


```nolang
/connect/sequences/actions/assign
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/sequences/actions/assign
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "targetObjectIds": [
    "3ttxx00000005nhAAA",
    "3ttxx00000006bhAAA"
  ],
  "sequencePolicyId": "1Vdxx0000004CFU"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sequence​PolicyId`|String|ID of the sequence policy.|Optional|65.0|
|`shouldPublish​Platform​Event`|Boolean|Indicates whether to publish a platform event when a sequence is assigned to a target record (`true`) or not (`false`).|Optional|65.0|
|`target​ObjectIds`|String[]|List of records to which the sequence pattern values are assigned.|Required|65.0|

## Response Body for POST

[Sequences Assignment](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-sequences-assignment-output.md)

