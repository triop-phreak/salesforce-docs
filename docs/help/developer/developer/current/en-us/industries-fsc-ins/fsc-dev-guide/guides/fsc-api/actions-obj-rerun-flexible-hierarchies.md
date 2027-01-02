---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c18a14ce04f380a9e33348de86a22ddc503a589c21d615c913081624da996f5
title: Re-Run Flexible Hierarchies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/actions-obj-rerun-flexible-hierarchies.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/actions-obj-rerun-flexible-hierarchies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba08c035fb537567d12711d12c6dafe2fb69ab42babb3a77a6dabe374a498ce
products:
  - Financial Services
---

# Re-Run Flexible Hierarchies

Re-run rule-based flexible hierarchies for a specified hierarchy definition. This action supports scheduled flow execution for automated reconciliation.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/rerunFlexibleHierarchies`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`operationMode`|string|Required. Operation to perform. Enter `create` to build new hierarchies or `update` to re-run existing hierarchies.|
|`relationshipGraphDefinitionIds`|string|Required when `operationMode` is `create`. 18-character ID of the flexible hierarchy definition to run.|
|`rootRecordIds`|string|Optional. IDs of the root records to build hierarchies for. Used only when `operationMode` is `create`. If `shouldIncludeAllRootRecords` is set to `true`, this input is ignored.|
|`shouldIncludeAllRootRecords`|boolean|Optional. Indicates whether to build hierarchies for all root records that match the definition's root filter. Used only when `operationMode` is `create`. If set to `true`, this input overrides `rootRecordIds`.|
|`effectiveFromDate`|date|Optional. Date when the created hierarchies become effective. Used only when `operationMode` is `create`.|
|`effectiveToDate`|date|Optional. Date when the created hierarchies stop being effective. Used only when `operationMode` is `create`.|
|`isActive`|boolean|Optional. Indicates whether the created hierarchies are active. Used only when `operationMode` is `create`. The default value is `true`.|
|`hierarchyIds`|string|Required when `operationMode` is `update`. IDs of the existing flexible hierarchies to re-run.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`hierarchyCount`|integer|Number of hierarchies queued for re-run.|
|`ignoredRootRecordIds`|string|IDs of root records that were skipped because no hierarchy exists for them.|
|`asyncRequestId`|string|18-character ID of the asynchronous request used to track completion. The value is `null` when no hierarchies are queued.|

## Example

**When operation mode is create**

This sample request is for the Re-Run Flexible Hierarchies action when `operationMode` is `create`.


```nolang
{
  "inputs": [
    {
      "operationMode": "create",
      "relationshipGraphDefinitionIds": [
        "06JVW00000007EP2AY"
      ],
      "rootRecordIds": [
        "001VW00000fnwG9YAI"
      ],
      "shouldIncludeAllRootRecords": false,
      "effectiveFromDate": "2026-12-09",
      "effectiveToDate": "2027-12-09",
      "isActive": true
    }
  ]
}
```

This sample response is for the Re-Run Flexible Hierarchies action when `operationMode` is `create`.


```nolang
[
  {
    "actionName": "rerunFlexibleHierarchies",
    "errors": null,
    "expectedError": false,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "ignoredRootRecordIds": [],
      "hierarchyCount": 1,
      "asyncRequestId": "1qGVW0000001QBl2AM"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```
**When operation mode is update**

This sample request is for the Re-Run Flexible Hierarchies action when `operationMode` is `update`.


```nolang
{
  "inputs": [
    {
      "operationMode": "update",
      "hierarchyIds": [
        "1aWVW0000004VbV2AU"
      ]
    }
  ]
}
```

This sample response is for the Re-Run Flexible Hierarchies action when `operationMode` is `update`.


```nolang
[
  {
    "actionName": "rerunFlexibleHierarchies",
    "errors": null,
    "expectedError": false,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "ignoredRootRecordIds": [],
      "hierarchyCount": 1,
      "asyncRequestId": null
    },
    "sortOrder": -1,
    "version": 1
  }
]
```
