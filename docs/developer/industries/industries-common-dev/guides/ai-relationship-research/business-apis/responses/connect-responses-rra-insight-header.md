---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a405f10b6df6b41951464f5c9e5b11248baae39eb976a77f669b4eabcea7a7e7
title: RRA Insight Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-insight-header.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 288f6e6e1b3d7fe7231bd4b496defb83a1ca0553096e0114091650821abd8486
products:
  - Industry Solutions
---

# RRA Insight Header

Header metadata for an insight (maps to RRAInsight).

| Property Name         | Type   | Description                                                                                            | Filter Group and Version | Available Version |
| --------------------- | ------ | ------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `aiScoringModelDefId` | String | ID of the AI scoring model definition that's used to generate the relationship insight.                | Big, 67.0                | 67.0              |
| `diagnosticDetails`   | String | Diagnostic information related to insight generation. Returned only when diagnostic output is enabled. | Big, 67.0                | 67.0              |
| `insightId`           | String | Unique identifier for the insight record.                                                              | Big, 67.0                | 67.0              |
| `jobId`               | String | Identifier of the asynchronous job that processed the insight generation request.                      | Big, 67.0                | 67.0              |
| `lastUpdated`         | String | Date and time when the insight was last updated.                                                       | Big, 67.0                | 67.0              |
| `status`              | String | Current processing status of the insight generation request, such as COMPLETED.                        | Big, 67.0                | 67.0              |
| `triggerSource`       | String | Indicates how the insight generation was initiated, for example, manual user action.                   | Big, 67.0                | 67.0              |
