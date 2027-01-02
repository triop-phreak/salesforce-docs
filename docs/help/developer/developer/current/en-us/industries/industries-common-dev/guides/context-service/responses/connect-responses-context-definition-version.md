---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04f0a4c91ed41cbc7565203bb561de5981e7790f78235636c418d320aeb2be82
title: Context Definition Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efa67175f1a98b67509711c0c0fda2eae9d2da02f95f7321aca983c80343a4e6
products:
  - Industry Solutions
---

# Context Definition Version

Output representation of context definition version.

| Property Name                | Type                                                      | Description                                                                        | Filter Group and Version | Available Version |
| ---------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDefinitionId`        | String                                                    | ID of context definition.                                                          | Small, 59.0              | 59.0              |
| `contextDefinitionVersionId` | String                                                    | ID of context definition version.                                                  | Small, 59.0              | 59.0              |
| `contextMappings`            | [Context Mapping[]](connect-responses-context-mapping.md) | List of context mappings.                                                          | Small, 59.0              | 59.0              |
| `contextNodes`               | [Context Node[]](connect-responses-context-node.md)       | List of context nodes.                                                             | Small, 59.0              | 59.0              |
| `endDate`                    | String                                                    | End date till context definition version is valid.                                 | Small, 59.0              | 59.0              |
| `isActive`                   | Boolean                                                   | Specifies if the context definition version is active (`true`) or not (`false`).   | Small, 59.0              | 59.0              |
| `isEditable`                 | Boolean                                                   | Specifies if the context definition version is editable (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `isSuccess`                  | Boolean                                                   | Specifies if the operation is success (`true`) or not (`false`).                   | Small, 59.0              | 59.0              |
| `startDate`                  | String                                                    | Start date from when context definition version is valid.                          | Small, 59.0              | 59.0              |
| `versionNumber`              | Integer                                                   | Version number.                                                                    | Small, 59.0              | 59.0              |
