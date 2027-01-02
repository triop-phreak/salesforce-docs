---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75438275b693fb411e8ed025e8e1282c848847e5354d52fdac76fd15a690ebb9
title: Handle Resource Absence Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-handle-resource-absence.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-handle-resource-absence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d726a0a8e24da218e64d4c695b2270b43aae1f083e9a5a580092a9b6053bf53
products:
  - Health
---

# Handle Resource Absence Action

Remove a service resource’s visit assignments for a specified period and optionally update the status of the affected visits to a specified value.

This action is available in API version 58.0 and later.

## Special Access Rules

The Remove Visit Assignments action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/handleResourceAbsence`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`endDateTime`|datetime|Required.<br/>End date and time of the period to remove service resource assignments from home visits.|
|`newServiceAppointmentStatus`|string|Status of affected service appointments after the service resource has been removed.|
|`serviceResourceId`|string|Required.<br/>ID of the service resource record to remove from home visits.|
|`startDateTime`|datetime|Required.<br/>Start date and time of the period to remove service resource assignments from home visits.|

## Outputs

None.

## Example

**POST**

This sample request is for the Handle Resource Absence action.


```nolang
{ 
  "inputs" : [
    {
      "endDateTime" : "2023-07-04T12:15:45.200-700",
      "newServiceAppointmentStatus" : "Resolved",
      "serviceResourceId" : "0Hnxx0000004C92CAE",
      "startDateTime" : "2023-07-04T11:00:56.235-700"
    }
  ]
}
```

This sample response is for the Handle Resource Absence action.


```nolang
[ {
  "actionName" : "handleResourceAbsence",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : null,
  "version" : 1
} ]
```

