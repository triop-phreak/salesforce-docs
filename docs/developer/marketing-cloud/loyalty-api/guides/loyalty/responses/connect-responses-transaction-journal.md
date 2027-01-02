---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d3102da7bd972c3a94e351617643c2cb508c1f8fa4f86fdc517111a284079d4
title: Transaction Journal Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-transaction-journal.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c2cd7fa25c6a6545074b65a74f4e6d87404cf1da837de2f9085e0393dc20daf
products:
  - Loyalty Management
---

# Transaction Journal Result

Output representation of the transaction journals result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Specifies the error message if the process has no rules or if no process qualifies for the transaction journal.|Small, 55.0|55.0|
|`executionSummary`|[Summary](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-summary.md)|Represents the execution summary of the transaction journals.|Small, 55.0|55.0|
|`processId`|String|The ID of the loyalty program process used to process the transaction journals.|Small, 55.0|55.0|
|`processName`|String|The name of the loyalty program process used to process the transaction journals.|Small, 55.0|55.0|
|`processRules`|[Loyalty Program Process Rule](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule.md)[]|The list of rules defined in the loyalty program process used to process the transaction journals.|Small, 55.0|55.0|

