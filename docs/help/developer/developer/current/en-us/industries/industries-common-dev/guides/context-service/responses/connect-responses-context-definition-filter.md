---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b46e64bdd12a7b90d8bc7ded52f5a1e173f61fa6d25b321a56f1dd7765769530
title: Context Definition Filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa8a3b6c22ae44da14c0768bfc2b1f0683edc1e22bb97b0068de3d1a6414112d
products:
  - Industry Solutions
---

# Context Definition Filter

Output representation details of a context definition filter.

## JSON Example

This example shows a sample response for the Context Definition Filter by ID (GET) request.



```nolang
{
  "contextDefinitionFilterId": "1Tlxx0000004DUuCAM",
  "contextDefinitionVersionId": "11pxx0000004VmmAAE",
  "filterName": "FilterAccount2",
  "filterApiName": "FilterAccount2",
  "filtersPerNode": "{&quot;Account&quot;:{&quot;filterCondition&quot;:{&quot;attribute&quot;:&quot;City&quot;,&quot;operator&quot;:&quot;EQUALS&quot;,&quot;operands&quot;:[{&quot;value&quot;:&quot;Bengaluru&quot;,&quot;type&quot;:&quot;STRING&quot;}],&quot;composite&quot;:false},&quot;orderByConditions&quot;:[{&quot;orderByAttribute&quot;:&quot;Name&quot;,&quot;ascending&quot;:false,&quot;nullsFirst&quot;:false}],&quot;limit&quot;:5}}"
  "isSuccess": true
}
```

This example shows a sample response for the Context Definition Filter By ID (PATCH) request.



```nolang
{
  "contextDefinitionFilterId": "1Tlxx0000004DUuCAM",
  "contextDefinitionVersionId": "11pxx0000004VmmAAE",
  "description": "Updated",
  "filterName": "FilterAccount2",
  "filterApiName": "FilterAccount2",
  "filtersPerNode": "{&quot;Account&quot;:{&quot;filterCondition&quot;:{&quot;attribute&quot;:&quot;City&quot;,&quot;operator&quot;:&quot;EQUALS&quot;,&quot;operands&quot;:[{&quot;value&quot;:&quot;Bengaluru&quot;,&quot;type&quot;:&quot;STRING&quot;}],&quot;composite&quot;:false},&quot;orderByConditions&quot;:[{&quot;orderByAttribute&quot;:&quot;Name&quot;,&quot;ascending&quot;:false,&quot;nullsFirst&quot;:false}],&quot;limit&quot;:5}}",
  "isSuccess": true
}
```

## Properties

| Property Name                | Type    | Description                                                                                                                                                                                                                                                                                                              | Filter Group and Version | Available Version |
| ---------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `contextDefinitionFilterId`  | String  | ID of the context definition filter.                                                                                                                                                                                                                                                                                     | Small, 65.0              | 65.0              |
| `contextDefinitionVersionId` | String  | Unique identifier of the specific context definition version to which this filter belongs.                                                                                                                                                                                                                               | Small, 65.0              | 65.0              |
| `description`                | String  | Details of the context definition filter such as the purpose of the filter. Use this field to document the filter's business logic, intended use case, or any important implementation details for future reference.                                                                                                     | Small, 65.0              | 65.0              |
| `filterApiName`              | String  | Unique API name identifier for the context definition filter.                                                                                                                                                                                                                                                            | Small, 65.0              | 65.0              |
| `filterName`                 | String  | Display name for the context definition filter.                                                                                                                                                                                                                                                                          | Small, 65.0              | 65.0              |
| `filtersPerNode`             | String  | A JSON string representation of the filter condition logic that defines the filter criteria. This field contains the structured query conditions that's evaluated to determine which records match the filter. The JSON structure typically includes field names, operators, and values that form the filter expression. | Small, 65.0              | 65.0              |
| `inheritedFrom`              | String  | Source context definition if filter is inherited in the GET request. This field is not applicable for POST request.                                                                                                                                                                                                      | Small, 65.0              | 65.0              |
| `isSuccess`                  | Boolean | Indicates whether the API request is successful (`true`) or not (`false`).                                                                                                                                                                                                                                               | Small, 65.0              | 65.0              |
