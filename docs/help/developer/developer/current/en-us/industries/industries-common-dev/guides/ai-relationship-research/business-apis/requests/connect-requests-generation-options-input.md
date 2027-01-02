---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2159ea7aa429b8961525af362bbf1337c86cd34a2091a2a70a9ee058e98e7c
title: Generation Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/requests/connect-requests-generation-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generation-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218b9467575dc39b0c9bdd096944cff8297f3177f89e8f76e331ea17654cbc44
products:
  - Industry Solutions
---

# Generation Options Input

Input representation that contains the settings to control the data sources and behavior used during relationship insight generation.

## JSON Example



```nolang

  "generationOptions": {
    "useDeepWebSearch": true,
    "useRecordContext": true,
    "generateSyntheticData": false
  }
```

## Properties

| Name                    | Type    | Description                                                                                                          | Required or Optional | Available Version |
| ----------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `generateSyntheticData` | Boolean | Indicates whether synthetic data must be generated for demonstration or testing purposes (`true`) or not (`false`).  | Optional             | 67.0              |
| `useDeepWebSearch`      | Boolean | Indicates whether deep web search must be used during insight generation (`true`) or not (`false`).                  | Optional             | 67.0              |
| `useRecordContext`      | Boolean | Indicates whether the context of the target record must be used during insight generation (`true`) or not (`false`). | Optional             | 67.0              |
