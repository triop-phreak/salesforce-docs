---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1719d7d276a65a2f62d1eac0b1baf9c682dd586022de79174ac4a17f3d13f451
title: Transaction Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-transaction-details-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5afff236f1afee7affb3b4a049a90f470cbf82b39ca6da875840be456f5b4a4d
products:
  - Loyalty Management
---

# Transaction Details

Output representation of the transaction journal ledger records.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`activityDate`|String|The activity date of the transaction journal.|Small, 58.0|58.0|
|`externalTransactionNumber`|String|The unique transaction number from an external system.|Small, 58.0|58.0|
|`journalSubTypeName`|String|The name of the journal subtype associated with the transaction journal record.|Small, 58.0|58.0|
|`journalTypeName`|String|The name of the journal type associated with the transaction journal record.|Small, 58.0|58.0|
|`pointsChange`|[Points Change Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-points-change-output.md)|The details of the points debited from or credited to the member's points balance by the transaction journal.|Small, 58.0|58.0|
|`productCategoryName`|String|The name of the product category associated with the transaction journal.|Small, 58.0|58.0|
|`productName`|String|The name of the product associated with the transaction journal.|Small, 58.0|58.0|
|`transactionAmount`|String|The amount that the member spent on the transaction journal.|Small, 58.0|58.0|
|`transactionJournalId`|String|The ID of the transaction journal record.|Small, 58.0|58.0|
|`transactionJournalNumber`|String|The unique number of the transaction journal record.|Small, 58.0|58.0|

