---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b5d6ec368ddcbd7318060a1d144a32777997846e920edef0c2ed258f0d5632d
title: Reschedule Recurring Home Visits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-reschedule-recurring-home-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-reschedule-recurring-home-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11cc42f759e03a5b5513a7937a476e4b41bcbed69341414e37ee8beebee85326
products:
  - Health
---

# Reschedule Recurring Home Visits Action

Reschedule all the home visits based on the recurrence pattern and scheduling policy provided.

This action is available in API version 60.0 and later.

## Special Access Rules

The Schedule Recurring Home Visit action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/rescheduleRecurringHomeVisits`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`schedulingPolicyId`|string|Required.<br/>ID of the home health scheduling policy to be used to schedule the home visit.|
|`firstVisitStartDateTime`|datetime|Required.<br/>Rescheduled date and time for the start of the first recurring home visit.|
|`firstVisitEndDateTime`|datetime|Rescheduled date and time for the end of the first recurring home visit.|
|`recurrenceFrequencyType`|string|Required.<br/>Days of recurring home visits. If specified, the `selectedDays` property is required. Valid values are:<br/> <ul><li>`Daily`</li><li>`Weekly`</li></ul>|
|`recurringDaysList`|string|Comma-delimited list of days to reschedule recurring home visits for the patient. For example, Monday, Thursday, Saturday. If` recurrenceFrequencyType` is set to Weekly, `recurringDaysList` is required.|
|`operatingHoursId`|string|ID of the operating hours record that specifies the time slots that the patient wants to reschedule recurring visits for.|
|`serviceAppointmentId`|string|Required.<br/>ID of the service appointment record that's associated with the first recurring home visit to be rescheduled.|

## Outputs

None.

## Example

**POST**

This sample request is for the Reschedule Recurring Home Visit action.


```nolang

{ 
  "inputs" : [
    {
      "schedulingPolicyId" : "001SG000005OtxxYA0",
      "serviceAppointmentId" : "0jyxx0000000001AAA",
      "firstVisitStartDateTime" : "2024-03-16T07:00:00.000Z",
      "firstVisitEndDateTime" : "2024-03-17T01:00:00.000Z",
      "operatingHoursId" : "0OHxx0000004CKKGA2",
      "recurrenceFrequencyType" : "WEEKLY",
      "recurringDaysList" : "Monday, Thursday"
    }
  ]
}
```

This sample response is for the Reschedule Recurring Home Visit action.


```nolang

[ {
  "actionName" : "rescheduleRecurringHomeVisits",
  "errors" : null,
  "isSuccess" : true,
  "version" : 1
} ]
```

