---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69458b516ccba6a6fbedb053973dc013cef460a93b28e0fb138a82d73af02859
title: Schedule Group Visits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-schedule-group-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-group-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bea3ed5c2db83f0474ba9e1e0756e723d8cee55b5bf40bd8d31ec301986141e2
products:
  - Health
---

# Schedule Group Visits Action

Create visiting records for patient home visits by bundling them into a group and scheduling either a single start-of-care visit or a series of recurring visits associated with the bundled records.

This action is available in API version 60.0 and later.

## Special Access Rules

The Schedule Group Visits action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/scheduleGroupVisits`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`schedulingPolicyId`|string|Required.<br/>ID of the home health scheduling policy to be used to schedule the group visits.|
|`appointmentBundlePolicyId`|string|Required.<br/>ID of the home health appointment bundle policy to be used to create the patient visit records.|
|`workTypeId`|string|Required.<br/>ID of the work type that represents the care service that the visits are being scheduled for.|
|`serviceTerritoryId`|string|Required.<br/>ID of the service territory record that contains the care resources to be assigned to the visits.|
|`firstVisitStartDateTime`|datetime|Required.<br/>Scheduled date and time for the start of the first group visit.|
|`firstVisitEndDateTime`|datetime|Date and time when the first group visit ends.|
|`operatingHoursId`|string|ID of the operating hours record that specifies the time slots to schedule the group visit for.|
|`skillsIdsList`|string|A comma-delimited list of record IDs of all skills required for the group visits.|
|`isRecurringVisit`|boolean|Indicates whether recurring visits are scheduled. If false, then a single start-of-care group visit is scheduled.|
|`recurrenceFrequencyType`|string|Required.<br/>Specifies the type of recurring group visits. If specified, the `selectedDays` property is required. Valid values are:<br/> <ul><li>`Daily`</li><li>`Weekly`</li></ul>|
|`recurringDaysList`|string|Comma-delimited list of days to schedule recurring group visits for patients. For example, Monday, Thursday, Saturday. If` recurrenceFrequencyType` is set to Weekly, `recurringDaysList` is required.|
|`visitsRequired`|integer|The number of recurring group visits to be scheduled.|
|`groupVisitAddress`|Apex-defined(Input example of apex type:`{“street":"123 Main St","city":"Cityville","state":"CA","zip":"12345"})`|An Apex GroupVisitAddress record that specifies the address where the group visit for the selected patients is scheduled.|
|`clinicalServiceRequestIdsList`|string|Comma-delimited list of record IDs of all clinical service requests of the selected patients in the group visit.|

## Outputs

None.

## Example

**POST**

This sample request is for the Schedule Group Visits action.


```nolang

{ 
  "inputs" : [
    {
      "schedulingPolicyId" : "001SG000005OtxxYA0",
      "appointmentBundlePolicyId" : "0jyxx0000000001AAA",
     ."workTypeId" : "0jyxx0000000001AAA",
      "serviceTerritoryId" : "0HxxG00000015dZ0AQ",
      "serviceTerritoryId" : "0HxxG00000015dZ0AQ",
      "firstVisitStartDateTime" : "2024-03-16T07:00:00.000Z",
      "isRecurringVisit" : "false",
      "operatingHoursId" : "0OHxx0000004CKKGA2",
      "recurrenceFrequencyType" : "WEEKLY",
      "recurringDaysList" : "Monday, Thursday",
      "clinicalServiceRequestIdsList" :["0jxxG0000000b1BYAQ","0jyxx0000000b1KYAQ"],
      "groupVisitAddress" :{ "city" : "Hyderabad" }
    }
  ]
}
```

This sample response is for the Schedule Group Visits action.


```nolang

[ {
  "actionName" : "scheduleGroupVisits",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
      "careServiceVisitPlanId": "null"
      "bundleStatusMessage": "Group visit request has been submitted"
    },
  "version" : 1
} ]
```

