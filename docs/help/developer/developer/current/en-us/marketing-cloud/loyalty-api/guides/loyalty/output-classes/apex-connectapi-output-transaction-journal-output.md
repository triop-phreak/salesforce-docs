---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 223be0fc0b8459b2aedee763ccb88cae07e9c3774ceb91c28a11c9eae2d888d4
title: ConnectApi.TransactionJournalOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-transaction-journal-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-transaction-journal-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9cf35fd38704f2674e68332cad6a515c6f8ac1bffd3025e752b3bc84b4d76a4
products:
  - Loyalty Management
---

# ConnectApi.TransactionJournalOutput

Output representation of the transaction journal records.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activityDate`|Datetime|The date and time of when the transaction journal record is created.|55.0|
|`journalSubType`|String|The journal subtype of the transaction journal record.|55.0|
|`journalType`|String|The journal type of the transaction journal record.|55.0|
|`loyaltyProgram`|String|The loyalty program associated with the transaction journal record.|55.0|
|`loyaltyProgramMember`|String|The membership number of the loyalty program member associated with the transaction journal record.|55.0|
|`referredMember`|String|The membership number of the loyalty program member who has referred the member.|55.0|
|`status`|`ConnectApi.​JournalStatusResource`|The status of the transaction journal record.|55.0|
|`transactionJournalId`|String|The ID of the transaction journal record created after the request is successful.|55.0|

Possible values are:

-   `Cancelled`
-   `Error`
-   `Pending`
-   `Processed`

