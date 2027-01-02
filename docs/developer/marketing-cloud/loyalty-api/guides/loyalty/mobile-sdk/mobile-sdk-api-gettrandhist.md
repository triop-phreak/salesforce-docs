---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38cdb6abed1dd59484e13a329f5a9f56ad17b0807d7b7440a992db7f8cd8608d
title: Transaction History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-gettrandhist.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-gettrandhist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c535238c2aed5c2cfb8b54699c4d4af51fffb2b2915897eaeb5687ce6e4e69e
products:
  - Loyalty Management
---

# Transaction History

Retrieve member’s transaction history, while asynchronously requesting data from the Transaction History API.

## Resource


```java
getTransactions(for:pageNumber:journalTypeName:journalSubTypeName:periodStartDate:periodEndDate:version:devMode:)
```

## Signature


```java
public func getTransactions(
    for membershipNumber: String,
    pageNumber: Int? = nil,
    journalTypeName: String? = nil,
    journalSubTypeName: String? = nil,
    periodStartDate: String? = nil,
    periodEndDate: String? = nil,
    version: String = LoyaltyAPIVersion.defaultVersion,
    devMode: Bool = false) async throws -> [TransactionJournal]
```

## Input Parameters

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`devMode`|Boolean|Indicates whether the request is run in developer mode `(true)` or not `(false)`.|Optional|
|`journalSubTypeName`|String|The subtype of the transaction journal record.|Optional|
|`journalTypeName`|String|The type of the transaction journal record. Possible values are `Accrual` or `Redemption`.|Optional|
|`membershipNumber`|String|Unique identifier of the member whose transactions are being retrieved.|Required|
|`pageNumber`|Integer|The page number to be returned. If you don’t specify a value, the first page is returned. Each page contains 200 transactions, sorted by their date of creation.|Optional|
|`periodStartDate`|String|Retrieve transaction journals starting on this date.|Optional|
|`periodEndDate`|String|Retrieve transaction journals until this date.|Optional|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Sample Output


```java
{
    "message": null,
    "status": true,
    "transactionJournalCount": 4,
    "transactionJournals": [
        {
            "activityDate": "2023-04-08T04:59:40.000Z",
            "additionalTransactionJournalAttributes": [],
            "journalTypeName": "Manual Points Adjustment",
            "pointsChange": [
                {
                    "changeInPoints": 100.0,
                    "loyaltyMemberCurrency": "Reward Points"
                }
            ],
            "transactionJournalId": "0lVRO00000002og2AA",
            "transactionJournalNumber": "00000035"
        },
        {
            "activityDate": "2023-04-08T04:58:07.000Z",
            "additionalTransactionJournalAttributes": [],
            "journalTypeName": "Manual Points Adjustment",
            "pointsChange": [
                {
                    "changeInPoints": 300.0,
                    "loyaltyMemberCurrency": "Reward Points"
                }
            ],
            "transactionJournalId": "0lVRO00000002ob2AA",
            "transactionJournalNumber": "00000034"
        },
        {
            "activityDate": "2023-04-08T04:56:38.000Z",
            "additionalTransactionJournalAttributes": [],
            "journalTypeName": "Manual Points Adjustment",
            "pointsChange": [
                {
                    "changeInPoints": -100.0,
                    "loyaltyMemberCurrency": "Reward Points"
                }
            ],
            "transactionJournalId": "0lVRO00000002oW2AQ",
            "transactionJournalNumber": "00000033"
        },
        {
            "activityDate": "2022-03-08T04:53:19.000Z",
            "additionalTransactionJournalAttributes": [],
            "journalTypeName": "Manual Points Adjustment",
            "pointsChange": [
                {
                    "changeInPoints": 100.0,
                    "loyaltyMemberCurrency": "Reward Points"
                }
            ],
            "transactionJournalId": "0lVRO00000002oR2AQ",
            "transactionJournalNumber": "00000032"
        }
    ]
}

```

## Output Parameters

|Parameter Name|Type|Description|
|--------------|----|-----------|
|`externalTransactionNumber`|String|The transaction journal record ID from an external source system.|
|`message`|String|The message explaining why the request failed.|
|`status`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|
|`transactionJournalCount`|Integer|The total number of transaction journals that match the input criteria.|
|`transactionJournals`|Map\<String, Object>[]|The details of the transaction journals.|

