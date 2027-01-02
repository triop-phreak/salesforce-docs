---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e640c5f6a74bf651f6a900cf65696ca77b25405e14fe74c3f1b38fb62134283d
title: Context Definition Filter List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-filter-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-filter-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6027cd7230d0a50d18ee703f8d131bd7a9dacfcc409b5c0a0a15eb8bc389ebf
products:
  - Industry Solutions
---

# Context Definition Filter List

Output representation details of context definition filter list.

## JSON Example



```nolang
{
  "contextDefinitionFilterList": [
    {
      "contextDefinitionFilterId": "1Tlxx0000004DRgCAM",
      "contextDefinitionVersionId": "11pxx0000004VmmAAE",
      "filterApiName": "FilterAccount"
      "filterName": "FilterAccount",
      "filtersPerNode": "{\n    &quot;Account&quot;: {\n      &quot;filterCondition&quot;: {\n        &quot;attribute&quot;: &quot;Name&quot;,\n        &quot;operator&quot;: &quot;EQUALS&quot;,\n        &quot;operands&quot;: [\n          {\n            &quot;value&quot;: &quot;Acme&quot;,&quot;type&quot;: &quot;STRING&quot;\n          }\n        ]\n      },\n      &quot;orderByConditions&quot;: [\n        {\n          &quot;orderByAttribute&quot;: &quot;Name&quot;,\n          &quot;ascending&quot;: false,\n          &quot;nullsFirst&quot;: false\n        }\n      ],\n      &quot;limit&quot;: 10\n    }\n  }"
    },
    {
      "contextDefinitionFilterId": "1Tlxx0000004DTICA2",
      "contextDefinitionVersionId": "11pxx0000004VmmAAE",
      "filterName": "FilterContact",
      "filterApiName": "FilterContact",
      "filtersPerNode": "{\n    &quot;Contact&quot;: {\n      &quot;filterCondition&quot;: {\n        &quot;attribute&quot;: &quot;FirstName&quot;,\n        &quot;operator&quot;: &quot;EQUALS&quot;,\n        &quot;operands&quot;: [\n          {\n            &quot;value&quot;: &quot;Howard&quot;,&quot;type&quot;: &quot;STRING&quot;\n          }\n        ]\n      }\n  }\n  }"
    }
  ],
  "contextDefinitionFilterListId": "4dd6fda2-3fa0-4075-8f03-33a1288ef009",
  "contextDefinitionId": "SimpleDef",
  "isSuccess": true
}
```

## Properties

| Property Name                   | Type                                                                          | Description                                                                | Filter Group and Version | Available Version |
| ------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDefinitionFilterList`   | [Context Definition Filter](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-filter.md)[] | List of context definition filters.                                        | Small, 65.0              | 65.0              |
| `contextDefinitionFilterListId` | String                                                                        | ID of the context definition filter list.                                  | Small, 65.0              | 65.0              |
| `contextDefinitionId`           | String                                                                        | ID of the context definition.                                              | Small, 65.0              | 65.0              |
| `isSuccess`                     | Boolean                                                                       | Indicates whether the API request is successful (`true`) or not (`false`). | Small, 65.0              | 65.0              |
