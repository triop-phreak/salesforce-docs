---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bd6977319b1b874299a62eaa4e02f28bbd4903a2aaa92d832b3efa91fe136db
title: Context Definition Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c974d3ed6f16f66cd99e583c53fefe66fcbdb5bd7b6923f04e6738ad49cc5fdf
products:
  - Industry Solutions
---

# Context Definition Output

Output representation of context definition.

| Property Name                  | Type                                                                              | Description                                                                                                                                     | Filter Group and Version | Available Version |
| ------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `activeVersionId`              | String                                                                            | ID of the active context definition version.                                                                                                    | Small, 59.0              | 59.0              |
| `canBeReferenceDefinition`     | Boolean                                                                           | Specifies if the context definition can be used as a reference definition to other context definitions (`true`) or not (`false`).               | Small, 63.0              | 63.0              |
| `contextDefinitionId`          | String                                                                            | ID of the context definition.                                                                                                                   | Small, 59.0              | 59.0              |
| `contextDefinitionVersionList` | [Context Definition Version](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-version.md)[]   | List of context definition versions.                                                                                                            | Small, 59.0              | 59.0              |
| `contextTtl`                   | Integer                                                                           | TTL of the context.                                                                                                                             | Small, 59.0              | 59.0              |
| `definition`                   | String                                                                            | Definition.                                                                                                                                     | Small, 59.0              | 59.0              |
| `definitionType`               | String                                                                            | Type of definition. Possible values are:<ul><li>`standard_executable`</li><li>`standard_nonexecutable`</li><li>`custom_nonexecutable`</li></ul> | Small, 60.0              | 60.0              |
| `developerName`                | String                                                                            | Developer name.                                                                                                                                 | Small, 59.0              | 59.0              |
| `hasSystemTags`                | String                                                                            | Specifies if the context definition has system node and tags attached (`true`) or not (`false`).                                                | Small, 63.0              | 63.0              |
| `interfaces`                   | String                                                                            | List of implemented Context Definition Interfaces for this context definition.                                                                  | Small, 62.0              | 62.0              |
| `isActive`                     | Boolean                                                                           | Specifies if the context definition is active (`true`) or not (`false`).                                                                        | Small, 59.0              | 59.0              |
| `isEditable`                   | Boolean                                                                           | Specifies if the context definition is editable (`true`) or not (`false`).                                                                      | Small, 59.0              | 59.0              |
| `isSuccess`                    | Boolean                                                                           | Specifies if the operation is success (`true`) or not (`false`).                                                                                | Small, 59.0              | 59.0              |
| `referenceContextDefinitions`  | [ContextDefinitionReference[]](connect-responses-context-definition-reference.md) | List of reference defintions this definition is referencing .                                                                                   | Small, 63.0              | 63.0              |
