---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0494101247a510dee115d3456f0078329084bc054b1f56f89634e17772b9bf29
title: Explainability Action Log Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/responses/connect-responses-explainability-action-log-create.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-explainability-action-log-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 678a8d7aa554fdaf57856b010e37a23a5086ab21f6f61a00ff4049af777912a0
products:
  - Industry Solutions
---

# Explainability Action Log Create

Output representation of the create Explainability action log request.

## JSON Example



```nolang
{
   "sequenceNumber" : 1,
   "uniqueIdentifier" : "de3b62ae-410b-419a-b75e-1d2d5cb24b88"
}
```

## Properties

| Property Name      | Type    | Description                                                                               | Filter Group and Version | Available Version |
| ------------------ | ------- | ----------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `sequenceNumber`   | Integer | The sequence number of the explainability action log.                                     | Small, 54.0              | 54.0              |
| `uniqueIdentifier` | String  | The unique ID of the explainability action log created after a successful create request. | Small, 54.0              | 54.0              |
