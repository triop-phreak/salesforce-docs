---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7d28e7ac757706e3579fb6c79bb0e60244839acfbdf512f3d7ef4615a156049
title: Context Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-definitions-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definitions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c1f62bde6e77e822ae00e50233457bdcb36ac8c2677307e15da620ebcf902b0
products:
  - Industry Solutions
---

# Context Definition Input

Input representation of the context definition.

## JSON Example



```nolang
{
   "name":"Example Definition",
   "description":"Example Description",
   "developerName":"John Doe",
   "startDate":"2023-06-02T00:00:00.000Z",
   "endDate":"2025-06-20T00:00:00.000Z",
   "isActive":false,
   "payload":"{\"contextDefinition\":{\"name\":\"ExampleDefinition\",\"description\":\"Example Description\",\"developerName\":\"ExampleDefinition\",\"contextDefinitionVersionList\":[{\"contextDefinitionVersion\":{\"isActive\":\"TRUE\",\"startDate\":\"2023-06-02T00:00:00.000Z\",\"endDate\":\"2025-06-20T00:00:00.000Z\",\"contextNodes\":[{\"name\":\"Claim\",\"isTransposable\":\"TRUE\",\"contextNodeId\":\"$param_claimId\",\"attributes\":[{\"dataType\":\"STRING\",\"type\":\"INPUT\",\"isFinal\":\"TRUE\",\"isKey\":\"false\",\"isValue\":\"true\",\"contextAttributeId\":\"$param_claimaccountId\",\"name\":\"Account\",\"contextTagList\":[{\"name\":\"ClaimAccount\"}]}],\"nodeChildren\":[{\"name\":\"ClaimItem\",\"isTransposable\":\"TRUE\",\"contextNodeId\":\"$param_claimItemId\",\"attributes\":[{\"dataType\":\"STRING\",\"type\":\"INPUT\",\"isFinal\":\"TRUE\",\"isKey\":\"FALSE\",\"isValue\":\"FALSE\",\"contextAttributeId\":\"$param_assetId\",\"name\":\"Asset\",\"contextTagList\":[{\"name\":\"ClaimItemAsset\"}]}],\"contextTagList\":[{\"contextNodeId\":\"$param_claimItemId\",\"name\":\"ClaimItem\"}]}],\"contextTagList\":[{\"contextNodeId\":\"$param_claimId\",\"name\":\"Claim\"}]}],\"contextMapping\":[{\"name\":\"Claim Order Mapping\",\"isDefault\":\"TRUE\",\"contextNodeMappings\":[{\"contextNodeId\":\"$param_claimId\",\"sObjectName\":\"Claim\",\"contextAttributeMappings\":[{\"contextAttributeId\":\"$param_claimaccountId\",\"hydrationSource\":\"SObject\",\"contextSObjectHydrationInfoList\":[{\"sObjectDomain\":\"Claim\",\"queryAttribute\":\"Account\",\"parentContextSObjectHydrationInfoList\":[{\"sObjectDomain\":\"Account\",\"queryAttribute\":\"Name\"}]}]}]},{\"contextNodeId\":\"$param_claimItemId\",\"sObjectName\":\"ClaimItem\",\"contextAttributeMappings\":[{\"contextAttributeId\":\"$param_assetId\",\"hydrationSource\":\"SObject\",\"contextSObjectHydrationInfoList\":[{\"sObjectDomain\":\"ClaimItem\",\"queryAttribute\":\"Asset\",\"parentContextSObjectHydrationInfoList\":[{\"sObjectDomain\":\"Asset\",\"queryAttribute\":\"Name\"}]}]}]}]}]}}]}}",
   "sourceDefinitionId":"11Oxx0000007MnhEAE",
   "contextTtl":30
}
```

## Properties

| Name                 | Type    | Description                                                    | Required or Optional | Available Version |
| -------------------- | ------- | -------------------------------------------------------------- | -------------------- | ----------------- |
| `contextTtl`         | Integer | Time to live (TTL) of context.                                 | Optional             | 59.0              |
| `description`        | String  | Short description of context definition.                       | Optional             | 59.0              |
| `developerName`      | String  | Developer name.                                                | Required             | 59.0              |
| `endDate`            | String  | End date till context definition is valid.                     | Optional             | 59.0              |
| `isActive`           | Boolean | Specifies whether context is active (`true`) or not (`false`). | Optional             | 59.0              |
| `name`               | String  | Name of the context definition.                                | Required             | 59.0              |
| `payload`            | String  | JSON payload containing all the definitions and mappings.      | Optional             | 59.0              |
| `sourceDefinitionId` | String  | Source context definition ID.                                  | Optional             | 59.0              |
| `startDate`          | String  | Start date from when context definition is valid.              | Required             | 59.0              |
