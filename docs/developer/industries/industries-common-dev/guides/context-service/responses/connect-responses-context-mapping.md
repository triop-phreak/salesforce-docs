---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03fded07a08c55e6698795a7d4cc4b4a9e456caebd34e0c92fae93eab0ef7148
title: Context Mapping Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acb90733731f595d6fcb3c50e83a4b36a86d74c7350178a24d60ac4137cdd428
products:
  - Industry Solutions
---

# Context Mapping Output

Output representation of context mapping.

| Property Name                  | Type                                                                | Description                                                                                                   | Filter Group and Version | Available Version |
| ------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDefinitionVersionID`   | String                                                              | ID of the context definition version.                                                                         | Small, 59.0              | 59.0              |
| `contextMappingID`             | String                                                              | ID of the context mapping.                                                                                    | Small, 59.0              | 59.0              |
| `contextNodeMappings`          | [Context Node Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node-mapping.md)[] | List of context node mappings.                                                                                | Small, 59.0              | 59.0              |
| `description`                  | String                                                              | Description of context mapping.                                                                               | Small, 59.0              | 59.0              |
| `isDefault`                    | Boolean                                                             | Specifies if you want to make it the default mapping for context definition (`true`) or not (`false`).        | Small, 59.0              | 59.0              |
| `isInputMapped`                | Boolean                                                             | Indicates whether the specified context mapping details are mapped with the source (`true`) or not (`false`). | Small, 61.0              | 61.0              |
| `isSuccess`                    | Boolean                                                             | Indicates whether the operation is successful (`true`) or not (`false`).                                      | Small, 59.0              | 59.0              |
| `intents`                      | List\<String>                                                       | Context mapping that’s associated with the usage of the `intents`.                                            | Small, 61.0              | 61.0              |
| `mappedContext​DefinitionName` | String                                                              | API name of the context definition when context-to-context mappings exist.                                    | Small, 61.0              | 61.0              |
| `name`                         | String                                                              | Name of the context mapping.                                                                                  | Small, 59.0              | 59.0              |
