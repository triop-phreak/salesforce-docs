---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa810479082d3f234a632f3b00e547c641bfd944e82c6618375c2c7bbd464160
title: Transaction Ledgers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-transaction-ledgers-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-ledgers-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 318ee2db1d6a80d88d69f00678e969fad051ac5301b498ce32a3d12476c3b541
products:
  - Loyalty Management
---

# Transaction Ledgers

Output representation of the transaction journals and the ledgers associated with the specified loyalty program member.

## Sample Response


```nolang
{
    "message": null,
    "status": true,
    "transactionJournalCount": 2,
    "externalTransactionNumber" : "123123"
    "transactionJournals": [
        {
            "activityDate": "2023-03-01T08:00:00.000Z",
            "additionalAttributes": [
                {
                    "fieldName": "additionalInfo__c",
                    "value": "null"
                },
                {
                    "fieldName": "Destination",
                    "value": "null"
                }
            ],
            "journalSubTypeName": "Product Buy",
            "journalTypeName": "Accrual",
            "pointsChange": [],
            "transactionJournalId": "0lVxx00000002rREAQ"
        },
        {
            "activityDate": "2023-02-01T20:00:00.000Z",
            "additionalAttributes": [
                {
                    "fieldName": "additionalInfo__c",
                    "value": "test123"
                },
                {
                    "fieldName": "Destination",
                    "value": "Jaipur"
                }
            ],
            "journalSubTypeName": "Member Enrollment",
            "journalTypeName": "Accrual",
            "pointsChange": [
                {
                    "changeInPoints": "-100.0",
                    "loyaltyMemberCurrency": "Tier Points"
                },
                {
                    "changeInPoints": "90.0",
                    "loyaltyMemberCurrency": "Reward Points"
                }
            ],
            "productCategoryName": "Gift",
            "productName": "New Member Gift Package",
            "transactionAmount": "1000.0",
            "transactionJournalId": "0lVxx00000000HlEAI"
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|The request response message.|Small, 58.0|58.0|
|`status`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 58.0|58.0|
|`transactionJournalCount`|Integer|The number of transaction journal records created for the member.|Small, 58.0|58.0|
|`transactionJournals`|[Transaction Details Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-details-output.md)|The details of the transaction journals.|Small, 58.0|58.0|

