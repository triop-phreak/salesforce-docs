---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70308dce06cf27147c68cbb8702200037e9754f87f9ce5f3e3be86a231a15d21
title: Sequences Assignment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-sequences-assignment-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sequences-assignment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa60bc1c2099ec590fe0f2c0f5d3a73055733f5ad327ed4ad1bd7d315bd18a2
products:
  - Revenue Cloud
---

# Sequences Assignment Input

Input representation of the details of the target objects to which the sequence pattern values are assigned.

## JSON Example


```nolang
{
  "targetObjectIds": [
    "3ttxx00000005nhAAA",
    "3ttxx00000006bhAAA"
  ],
  "sequencePolicyId": "1Vdxx0000004CFU"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sequence​PolicyId`|String|ID of the sequence policy.|Optional|65.0|
|`shouldPublish​Platform​Event`|Boolean|Indicates whether to publish a platform event when a sequence is assigned to a target record (`true`) or not (`false`).|Optional|65.0|
|`target​ObjectIds`|String[]|List of records to which the sequence pattern values are assigned.|Required|65.0|

