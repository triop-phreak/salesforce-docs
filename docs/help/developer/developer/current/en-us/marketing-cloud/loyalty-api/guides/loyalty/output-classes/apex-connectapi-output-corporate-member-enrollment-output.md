---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5221c2f32fd5a05da54702e2c13a4018809b730c80c849aaad478bcc42eb01ec
title: ConnectApi.CorporateMemberOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-corporate-member-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-corporate-member-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a640a8fbed6bdb9d9b24c4eecbaeae6f920a5d19b3ce71fcc7b011661e28998a
products:
  - Loyalty Management
---

# ConnectApi.CorporateMemberOutput

Output representation of the corporate member enrollment create request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|The ID of the account record associated with the loyalty program member record.|55.0|
|`loyaltyProgram​MemberId`|String|The ID of the loyalty program member record created for the corporate member.|55.0|
|`loyaltyProgramName`|String|The name of the loyalty program in which the corporate member is enrolled.|55.0|
|`membershipNumber`|String|The membership number created for the loyalty program member record.|55.0|
|`transactionJournals`|List\<[`ConnectApi.TransactionJournalOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-transaction-journal-output.md)>|The list of the transaction journal records created after the request is successful.|55.0|

