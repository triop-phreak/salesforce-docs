---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99487f6049488584f4cb32bccc2a33da1e2d1a2d5cfe3300f406b43d101cd426
title: Schedule Home Visit Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-schedule-home-visit.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-home-visit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6903cf5b9571e0bdbda4fb0b1b625a0281001e8e9b9e9c7ad975a0ea0b11915
products:
  - Health
---

# Schedule Home Visit Action

Schedule a home visit for the patient to assess the condition before scheduling the recurring visits for the patient care.

This action is available in API version 58.0 and later.

## Special Access Rules

The Schedule Home Visit action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/scheduleHomeVisit`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`schedulingPolicyId`|String|Required.<br/>ID of the scheduling policy that determines the service resource and the visit time to assign to the specified service appointment.|
|`serviceAppointmentId`|String|Required.<br/>ID of the service appointment that’s assigned a service resource for the home visit.|

## Outputs

None.

## Example

**POST**

This sample request is for the Schedule Home Visit action.


```nolang

{ 
  "inputs" : [
    {
      "schedulingPolicyId" : "7sTSG00000001H32AI",
      "serviceAppointmentId" : "08pSG0000000QSLYA2"
    }
  ]
}
```

This sample response is for the Schedule Home Visit action.


```nolang

[ {
  "actionName" : "scheduleHomeVisit",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : null,
  "version" : 1
} ]
```

