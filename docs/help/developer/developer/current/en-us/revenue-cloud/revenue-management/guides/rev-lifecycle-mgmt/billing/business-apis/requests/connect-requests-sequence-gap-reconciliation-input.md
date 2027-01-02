---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87ab1cb35b3396b2eaf4de3a75986305c8356197e5b0f2ba186ae056bebfda8e
title: Sequence Gap Reconciliation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-sequence-gap-reconciliation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sequence-gap-reconciliation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c41c28c49c4c63f7f9f8717465df9d21e273f4e888ca72068d71ee31cb7b785e
products:
  - Revenue Cloud
---

# Sequence Gap Reconciliation Input

Input representation of the details that are used to identify and reconcile gaps in sequence values based on the sequence policy or target object.

## JSON Example

This example shows a sample request that specifies the list of sequence policies for gap reconciliation.


```nolang
{
  "sequencePolicyIds": [
    "1vdxx0000000abc",
    "1vdxx0000000def"
  ]
}
```

This example shows a sample request that specifies the target invoice object for gap reconciliation.


```nolang
{
  "targetObjects": [
    "Invoice"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sequence​PolicyIds`|String[]|List of IDs of the sequence policies.|Required if the `targetObjects` property isn't specified. You must not specify both properties.|65.0|
|`target​Objects`|String[]|List of objects to which the policies are applied. Valid values are `Invoice`; or `CreditMemo`—Available in API version 66.0 and later.|Required if the `sequencePolicyIds` property isn't specified. You must not specify both properties.|65.0|

