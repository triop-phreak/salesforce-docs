---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24c29de87884022657eb46b30f42f2b4dcc18d4a5e7bed36432e17008c332337
title: Start Flexible Hierarchy Synchronization Check
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/actions-obj-start-flexible-hierarchy-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/actions-obj-start-flexible-hierarchy-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e4ccf4ce1cda31e62c5508a0f4a6b0c0dedd667c886a051fb1613bff860a3d4
products:
  - Financial Services
---

# Start Flexible Hierarchy Synchronization Check

Start a job to check whether the specified rule-based flexible hierarchies are synchronized with their rules. This action returns a Flexible Hierarchy Job Run ID for tracking the job.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/startFlexibleHierarchySync`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`hierarchyIds`|string|Required. Collection of rule-based flexible hierarchy IDs to check for synchronization. Each flexible hierarchy is evaluated independently.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`asyncRequestId`|string|ID of the Flexible Hierarchy Job Run record used to track the synchronization check job.|

## Example

**POST**

This sample request is for the Start Flexible Hierarchy Synchronization Check action.


```nolang
{
  "inputs": [
    {
      "hierarchyIds": [
        "1aWfiP0000006DVEBY",
        "1aWfiP0000006DVFBY"
      ]
    }
  ]
}
```

This sample response is for the Start Flexible Hierarchy Synchronization Check action.


```nolang
{
  "actionName": "startFlexibleHierarchySync",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "asyncRequestId": "1qGxx00000001AbEAI"
  },
  "version": 1
}
```
