---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76b81aed1e0245713fd911879156451c33e9e9f9695c067e4bc4fb8c560bf6a8
title: PromotionPushRemoteActionExtension Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/global-tpm-promotion-push-remote-action.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/global-tpm-promotion-push-remote-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a429b67344d21f5807663ca0690645423284fb4352cbd1e08e93f0820061258
products:
  - Consumer Goods
---

# PromotionPushRemoteActionExtension Class

This Apex class provides programmatic access to the TPM Push Promotion Process Remote Actions.

## Namespace

`cgcloud`

The following are the three global static methods for `PromotionPushRemoteActionExtension`.

-   **readLOExtChildPromotions**
-   **pushBOPromotion**
-   **synchronizeBOPromotion**

## Sample Code Snippet


```nolang
String parentPromotionId = '<FILLHERE>';
String readParams = '{"promotionId":"' + parentPromotionId + '"}';
String txid = cgcloud.TransactionHandler.getTransactionIdentifier();
cgcloud.PromotionPushRemoteActionExtension.pushBOPromotion(txid, readParams);
```

## readLOExtChildPromotions (txId, readParams)

Reads the list of child promotions available for a parent promotion.

**API Version:** 65.0 and later

**Signature**


```nolang
global static List<cgcloud__Promotion__c> readLOExtChildPromotions(String txId, String
      readParams)
```

**Signature Parameters**

-   `txId`: Enter the GUID of the transaction that is used to log and track the status of promotions that were pushed. It is also used to find status details in push related to the Batch Run Status record and the Promotion Push Status record.
-   `readParams`: A JSON snippet that contains the parent promotion ID within the parentId property.

## pushBOPromotion (txId, readParams)

Triggers the push process for the parent promotion ID provided as an input. Trigger error is thrown as an exception.

**API Version:** 65.0 and later

**Signature**


```nolang
global static void pushBOPromotion(String txId, String readParams)
```

**Signature Parameters**

-   `txId`: Enter the GUID of the transaction that is used to log and track the status of promotions that were pushed. It is also used to find status details in push related to the Batch Run Status record and the Promotion Push Status record.
-   `readParams`: A JSON snippet that contains the parent promotion ID within the parentId property.

## synchronizeBOPromotion (txId, readParams)

Synchronizes and triggers the push process for the parent promotion ID provided as an input. The method returns true only if the push is triggered successfully. The method returns false in case of a push trigger error. For example, when the scheduling threshold limit is reached or if push is already in progress. The push trigger error is sent as a notification to the user who is calling the method.

**API Version:** 65.0 and later

**Signature**


```nolang
global static Boolean synchronizeBOPromotion(String txId, String readParams)
```

**Signature Parameters**

-   `txId`: Enter the GUID of the transaction that is used to log and track the status of promotions that were pushed. It is also used to find status details in push related to the Batch Run Status record and the Promotion Push Status record.
-   `readParams`: A JSON snippet that contains the parent promotion ID within the parentId property.

-   **[Best Practices for PromotionPushRemoteActionExtension](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-best-practices-push-promotion.md)**  


    This topic focuses on different types of Apex implementations to push multiple parent promotions.


