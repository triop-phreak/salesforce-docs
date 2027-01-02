---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea0ee6127b840053866fe8ca98f81448f75155fe74e4a480a82bdee08dcf91c
title: Clause Generation Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-clause-generation-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-clause-generation-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d88331d1de3803625d6f22090339cd67ae07beed19e5df5658444ef76511ca5
products:
  - Insurance
---

# Clause Generation Options Input

Input representation for clause generation options.

## JSON Example


```nolang
{
  "generateClausesAsync": true,
  "generateManualClauses": false,
  "saveContext": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`generate​Clauses​Async`|Boolean|Indicates whether to generate clauses asynchronously (`true`) or not (`false`).|Optional|65.0|
|`generate​Manual​Clauses`|Boolean|Indicates whether to generate clauses manually (`true`) or not (`false`).|Optional|65.0|
|`saveContext`|Boolean|Indicates whether to save the context while generating the product clause (`true`) or not (`false`).|Optional|65.0|

