---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c20493784ba086adee1fbd85bef41c67ed179a45c9fe0cea1939fb9d343d8bf6
title: Message Template Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-message-template-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-message-template-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 885a64d1feab2441ad1c80c47bd47a0aaf364eaf821031f82ee39c41afecc3fe
products:
  - Industry Solutions
---

# Message Template Detail

Output representation of explainability message template details.

## JSON Example



```nolang
{
  "expressionSetStepType": "Branch",
  "id": "8U8x00000000027CAA",
  "isDefault": true,
  "message": "This is Branch Passing Message",
  "name": "BranchMessageTemplate",
  "resultType": "Passed"
}
```

## Properties

| Property Name             | Type    | Description                                                                                                                                                                                                                                                                                                      | Filter Group and Version | Available Version |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `expression​SetStep​Type` | String  | The step type in an expression set version that uses the explainability message template.<br>Possible values:<br><ul><li>Calculation</li><li>Branch</li><li>Condition</li><li>Decision Matrix Lookup</li><li>Decision Table Lookup</li><li>Aggregation</li><li>Sub Expression</li><li>Business Element</li></ul> | Small, 56.0              | 56.0              |
| `id`                      | String  | The record ID of the explainability message template.                                                                                                                                                                                                                                                            | Small, 56.0              | 56.0              |
| `isDefault`               | Boolean | Indicates whether the decision explainer template for a specified step type is default (`true`) or not (`false`).                                                                                                                                                                                                | Small, 56.0              | 56.0              |
| `message`                 | String  | The explanation message in the explainability message template for a specific expression set step type.                                                                                                                                                                                                          | Small, 56.0              | 56.0              |
| `name`                    | String  | The name that identifies the explainability message template.                                                                                                                                                                                                                                                    | Small, 56.0              | 56.0              |
| `resultType`              | String  | The type of result for which the message template can be used. The step type for which the result is evaluated can be a condition, conditional group, or branch.<br> Possible Values:<br> <ul><li>`Passed`</li><li>`Failed`</li></ul>                                                                            | Small, 56.0              | 56.0              |
