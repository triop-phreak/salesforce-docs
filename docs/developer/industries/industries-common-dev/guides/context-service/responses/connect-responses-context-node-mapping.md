---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5136f76874f17ea8cbf9ec62591a2612600c4aa6fccd6a94abae04232fd9223b
title: Context Node Mapping Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-node-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01553d4f2b35347f8b7bafabe72f770c6e028b1c367cfbd3a266f6216320f332
products:
  - Industry Solutions
---

# Context Node Mapping Output

Output representation of the context node mapping.

| Property Name          | Type                                                                          | Description                                                         | Filter Group and Version | Available Version |
| ---------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attributeMappings`    | [Context Attribute Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-mapping.md)[] | List of the context attribute mappings.                             | Small, 59.0              | 59.0              |
| `contextMappingID`     | String                                                                        | ID of the context mapping.                                          | Small, 59.0              | 59.0              |
| `contextNodeID`        | String                                                                        | ID of the context node.                                             | Small, 59.0              | 59.0              |
| `contextNodeMappingID` | String                                                                        | ID of this context node mapping.                                    | Small, 59.0              | 59.0              |
| `isSuccess`            | Boolean                                                                       | Specifies if the operation is successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `mappedContext​NodeId` | String                                                                        | Node ID in the source context definition.                           | Small, 61.0              | 61.0              |
| `sObjectName`          | String                                                                        | SObject name.                                                       | Small, 59.0              | 59.0              |
