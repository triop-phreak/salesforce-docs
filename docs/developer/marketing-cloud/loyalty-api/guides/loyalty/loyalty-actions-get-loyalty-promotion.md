---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f09ed074990e5968c164b25e95cab1c8fa773bdb1e865750621954c0d6b7b92
title: Get Promotions Based on Transaction Journal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-get-loyalty-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-loyalty-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80bc083df5630e5c2ccd4f91279db5475e3190b809fade53b6e9dbaaac72fd78
products:
  - Loyalty Management
---

# Get Promotions Based on Transaction Journal

Retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions.

For more information about how the `getLoyaltyPromotion` action filters eligible promotions, see [Get a List of Promotions Applicable for a Transaction](https://help.salesforce.com/articleView?id=loyalty_promotion_action_transaction.htm) in Salesforce Help.

This action is available in API version 53.0 and later.

## Special Access Rules

This action is available in orgs where either B2C - Loyalty, B2C - Loyalty Plus, Loyalty Management - Growth, or Loyalty Management - Advanced license is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getLoyaltyPromotion`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`JournalId`|ID|Required. ID of an Accrual or Redemption type Transaction Journal record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`PromotionRecords`|sObject|Promotion records that are eligible for the transaction journal.|

## Example

**POST**

Here's a sample request for the Get Promotions Based on Transaction Journal action.


```nolang
{
   "inputs": [ {
      "JournalId":"0lVxx000000016GMAQ"
   } ]
}
```

Here's a sample response for the Get Promotions Based on Transaction Journal action.


```nolang
[ {
  "actionName" : "getLoyaltyPromotion",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "PromotionRecords" : [ {
      "attributes" : {
        "type" : "Promotion",
        "url" : "/services/data/v53.0/sobjects/Promotion/0c8T10000004CBEIA2"
      },
      "Id" : "0c8xx0000004CBEIA2",
      "OwnerId" : "005xx000000HwDoIAK",
      "IsDeleted" : false,
      "Name" : "Sample Promotion",
      "CreatedDate" : "2021-07-21T04:13:15.000+0000",
      "CreatedById" : "005xx000000HwDoIAK",
      "LastModifiedDate" : "2021-07-21T04:13:15.000+0000",
      "LastModifiedById" : "005xx000000HwDoIAK",
      "SystemModstamp" : "2021-07-21T04:13:15.000+0000",
      "LastViewedDate" : "2021-07-21T04:15:21.000+0000",
      "LastReferencedDate" : "2021-07-21T04:15:21.000+0000",
      "StartDate" : "2021-07-20",
      "IsActive" : true,
      "LoyaltyPromotionType" : "Cumulative",
      "IsEnrollmentRequired" : false,
      "CumulativeUsageTarget" : 100,
      "FulfillmentAction" : "CreditPoints",
      "LoyaltyProgramId" : "0lpxx00000000HWIAY",
      "TotalRewardPoints" : 100,
      "LoyaltyProgramCurrencyId" : "0lcxx00000000XeIAI",
      "TransactionJournalType" : "Accrual",
      "IsPointsWithFactor" : false
    } ]
  }
} ]
```

