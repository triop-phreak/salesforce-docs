---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d5d2b22712b475cd27c1555869d42fa904416cb82d91dd7aa5b1d75b442aab
title: Generate Relationship Insights Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/requests/connect-requests-generate-relationship-insights-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generate-relationship-insights-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcdfdd281641cac39bed8d27ef0c099e1c5f567f77d418bf2007fc5b563268e6
products:
  - Industry Solutions
---

# Generate Relationship Insights Input

Input representation that contains the information required to generate relationship insights for a Salesforce record.

## JSON Example



```nolang
{
  "targetRecordId": "006xx0000001234AAA",
  "targetObject": "Opportunity",
  "useCaseApiName": "RRA_Default",
  "regenerationMode": "REFRESH_IF_EXPIRED",
  "generationOptions": {
    "useDeepWebSearch": true,
    "useRecordContext": true,
    "generateSyntheticData": false
  },
  "maxRelationships": 12,
  "requestMetadata": {
    "clientId": "RRA_LAB_Component",
    "correlationId": "f5a5c8c4-1234-5678-9abc-001122334455"
  }
}

```

## Properties

| Name                | Type                                                                       | Description                                                                                                                                                                                                                                      | Required or Optional | Available Version |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `generationOptions` | [Generation Options Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generation-options-input.md)[] | Optional settings that influence data sources and generation behavior, such as enabling deep web search, using record context, or generating synthetic data for demonstrations.                                                                  | Optional             | 67.0              |
| `maxRelationships`  | Integer                                                                    | Maximum number of relationships to retain in the generated insight graph. If not specified, the value defaults to the Relationship Research Agent configuration, for example, MAX_REL_PER_INSIGHT.                                               | Optional             | 67.0              |
| `regenerationMode`  | String                                                                     | Regeneration strategy for relationship insights. Possible values include ALWAYS_REGENERATE, REFRESH_IF_EXPIRED, and REUSE_IF_FRESH. This setting controls whether an existing insight is reused or regenerated.                                  | Optional             | 67.0              |
| `requestMetadata`   | Map\<String, Object>                                                       | Additional diagnostic or routing metadata, such as clientId or correlationId, used for observability, tracing, and debugging.                                                                                                                    | Optional             | 67.0              |
| `targetObject`      | String                                                                     | API name of the target SObject type, such as Opportunity. If not provided, the value is derived from targetRecordId.                                                                                                                             | Optional             | 67.0              |
| `targetRecordId`    | String                                                                     | Salesforce record ID for which relationship insights must be generated. For example, Opportunity, Account, Contact.                                                                                                                              | Required             | 67.0              |
| `useCaseApiId`      | String                                                                     | ID of the relationship research insight use case applied during insight generation.                                                                                                                                                              | Optional             | 67.0              |
| `useCaseApiName`    | String                                                                     | API name of the Relationship Research Agent use case configuration to apply. This value maps to the Template Config Definition in SDB. If not provided, the default org-level or object-level Relationship Research Agent configuration is used. | Optional             | 67.0              |
