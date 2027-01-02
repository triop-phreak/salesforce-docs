---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a75c7948c0f873cf65ec9ec7610e2b918b979e88365f20d9410e34f479111e0
title: ConnectApi.IndividualMemberOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-individual-member-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-individual-member-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf8ca42012b574d4455a86cdb50fd9577382b2ff7ff91966918ef134b66eac33
products:
  - Loyalty Management
---

# ConnectApi.IndividualMemberOutput

Output representation of the individual member create request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contactId`|String|The ID of the loyalty program member record created for the individual member.|55.0|
|`loyaltyProgram​MemberId`|String|The ID of the contact record associated with the loyalty program member record.|55.0|
|`loyaltyProgramName`|String|The name of the loyalty program in which the individual member is enrolled.|55.0|
|`membershipNumber`|String|The membership number created for the loyalty program member record.|55.0|
|`transactionJournals`|List\<[`ConnectApi.TransactionJournalOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-transaction-journal-output.md)>|The list of the transaction journal records created after the request is successful.|55.0|

