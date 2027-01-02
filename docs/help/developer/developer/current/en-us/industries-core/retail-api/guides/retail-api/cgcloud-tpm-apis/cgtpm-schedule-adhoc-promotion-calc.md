---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87486da1ef73ac40cdb3dd36b30ed1f5fea7417716ee3e6a9c2e0c67f28cd098
title: Schedule Adhoc Promotion Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-adhoc-promotion-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-adhoc-promotion-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1af824fbe81f9522171ce6cb9ad5afdef6c147959db1d52d4e6af8059d6ad51
products:
  - Consumer Goods
---

# Schedule Adhoc Promotion Calculation

Schedules one promotion for off-platform calculation in an ad-hoc transaction.

You must first register a transaction using the `BEGIN_JOB_SCHEDULING_TRANSACTION` request to schedule off-platform calculations.

## Resource


```nolang
SCHEDULE_ADHOC_PROMOTION_CALCULATION
```

## Available version

55.0

## Request Parameters

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`adhocTransactionId`|String|ID of the adhoc transaction record.|Required|
|`salesOrg`|String|ID of the sales org.|Required|
|`promotion`|Object|Promotion object.|Required|

## Apex Request Example


```apex
// name of the salesorg for which the promotion belongs to
String salesOrg = '0001';
// Adhoc Transaction Id obtained from previous call
String adhocTransactionId = 'xxxx-xxxx-xxxxxxxx-xxxx-xxxx';
// Promotion id
String promotionId = 'xxx000000000001';
<namespace>.OffPlatformCallout callout = new <namespace>.OffPlatformCallout(
      'SCHEDULE_ADHOC_PROMOTION_CALCULATION',
      salesOrg
);
// Do request
<namespace>.OffplatformCalloutResponse response = callout.execute(
    txId,
    new Map<String, String> { 'promotionId' => promotionId },
    JSON.serialize(new Map<String, Object> {
       'adhoctransactionid' => adhocTransactionId,
       'salesorg' => salesOrg,
       'promotion' => new <namespace>.PromotionWebServiceCall.WSRequestBodyV1(....)
    })
);
if (response.status != 200) {
    // Handle error
}
```

