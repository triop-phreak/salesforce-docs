---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 405a76dfe44888ac441f1e7fa26fb04e0517311fd4f9eacf2f5600edcf69aff6
title: Sequence Gap Reconciliation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-sequences-gap-reconciliation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-sequences-gap-reconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a314a6c2f9f7b35a3eb258b65e9af45c265a630e47632619f102162c0f505255
products:
  - Revenue Cloud
---

# Sequence Gap Reconciliation (POST)

Restore a missing sequence value identified by using this API in gapless-enabled sequences. This sequence value can be used later in the subsequent sequence policy numbering, ensuring there are no gaps.

## Special Access Rules

You need the Billing Admin permission set to use this API.

## Resource


```nolang
/connect/sequences/gap-reconciliation
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/sequences/gap-reconciliation
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sequence​PolicyIds`|String[]|List of IDs of the sequence policies.|Required if the `targetObjects` property isn't specified. You must not specify both properties.|65.0|
|`target​Objects`|String[]|List of objects to which the policies are applied. Valid values are `Invoice`; or `CreditMemo`—Available in API version 66.0 and later.|Required if the `sequencePolicyIds` property isn't specified. You must not specify both properties.|65.0|

## Response Body for POST

[Sequence Gap Reconciliation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-sequence-gap-reconciliation-output.md)

