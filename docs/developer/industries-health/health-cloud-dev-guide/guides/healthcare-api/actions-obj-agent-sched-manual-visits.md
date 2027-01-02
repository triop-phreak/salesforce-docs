---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05c419b29b1fd7dbd9f2ee030eff1b89caeb2460a2181bc66ae50ccde351665e
title: Schedule Home Healthcare Visits Manually Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-agent-sched-manual-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-agent-sched-manual-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce29490394ec132487a019e3d52601bc04ddd7658c5d3a605857a3e57f0e3e17
products:
  - Health
---

# Schedule Home Healthcare Visits Manually Action

Schedules start of care and recurring home healthcare visits manually for a clinical service request. You must have Home Health enabled to use this action.

One request schedules either several recurring visit series or a single start of care visit. The action reads the already-resolved visit slots and does not expand a recurrence rule. A recurring request returns one CareServiceVisitPlan ID shared by the series. A start of care request returns the created CareServiceVisit ID in `careServiceVisitPlanIds`.

This action is available in Health Cloud.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/agentSchedManualVisits`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|String|Required.<br/>The ID of the patient account that the visits are scheduled for.|
|`clinicalServiceRequestId`|String|Required.<br/>The ID of the clinical service request that the visits are scheduled for.|
|`recurringVisitSchedulingInput`|Apex|Required.<br/>An Apex `HealthCloudExt__RecurringVisitSchedulingInput` record that contains scheduling input details about the manually scheduled visits. See [Recurring Visit Scheduling Input](#recurring-visit-scheduling-input).|

## Recurring Visit Scheduling Input

`recurringVisitSchedulingInput` is one `HealthCloudExt__RecurringVisitSchedulingInput` record.

|Field|Description|
|-----|-----------|
|`visitType`|The kind of visits to schedule. Valid values are `StartOfCare` and `Recurring`. If this field is omitted, the action uses `Recurring`.|
|`visitAddress`|The address to apply to every generated visit. If this field is omitted, each visit uses the patient account address. See [Visit Address](#visit-address).|
|`visitRecurrenceDetails`|The visit series to schedule. A request can include up to 20 series. A start of care request supports exactly one series. See [Visit Recurrence Details](#visit-recurrence-details).|

## Visit Address

|Field|Description|
|-----|-----------|
|`street`|The street address.|
|`city`|The city.|
|`state`|The state.|
|`postalCode`|The postal code.|
|`country`|The country.|

## Visit Recurrence Details

Each `visitRecurrenceDetails` record is one visit series. Manual scheduling is slot-driven. `rrule` and `isTimeSlotFromOperatingHours` are stored so the recurrence pattern can be shown. The action does not expand `rrule`.

|Field|Description|
|-----|-----------|
|`recurrenceOrder`|The order of the series.|
|`startDate`|The start date of the series. Visit time slots use this date.|
|`schedulingPolicyId`|The ID of the scheduling policy for the series.|
|`serviceTerritoryId`|The ID of the service territory for the series.|
|`operatingHoursId`|The ID of the operating hours for the series.|
|`visitSourceId`|The ID of the source record for the series.|
|`rrule`|The recurrence rule. The action stores this value and does not expand it.|
|`isTimeSlotFromOperatingHours`|Indicates whether the time slots were derived from operating hours. The action stores this value and does not use it to calculate slots.|
|`visitWorkTypes`|The work types for the series, including the required resource and the resolved visit assignments. See [Visit Work Types](#visit-work-types).|
|`visitTimeSlots`|The time-of-day slots for the series. See [Visit Time Slots](#visit-time-slots).|

## Visit Work Types

|Field|Description|
|-----|-----------|
|`workTypeId`|The ID of the work type.|
|`skillIds`|The IDs of the skills required for the visits.|
|`requiredResources`|The resources required for the visits.|
|`preferredResources`|The preferred resources for the visits.|
|`excludedResources`|The resources to exclude from the visits.|
|`duration`|The duration of each visit.|
|`workPlanTemplateIds`|The IDs of the work plan templates that specify the care instructions for the series.|
|`additionalVisitInstructions`|Additional instructions that are created as work steps for the series.|
|`additionalVisitInstructionTitle`|The title of the additional visit instructions.|
|`transformedRecommendationsList`|The resolved per-visit assignments. Each assignment includes `resourceRecommendations`. A resource recommendation has a `resourceId` and `scheduleIntervalRecommendations`, and each interval has `startDateTime`, `endDateTime`, and `sequence`.|

## Visit Time Slots

`visitTimeSlots` are the recipe time of day. The visit date comes from `startDate` on the series.

|Field|Description|
|-----|-----------|
|`slotOrder`|The order of the time slot.|
|`slotStartTime`|The start time of the slot.|
|`slotEndTime`|The end time of the slot.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`careServiceVisitPlanIds`|String[]|The collection of IDs of care service visit plan records created for the manually scheduled home visits. A recurring request returns one CareServiceVisitPlan ID. A start of care request returns the created CareServiceVisit ID.|

## Example

**POST**

This sample request schedules one recurring series. The slots in `transformedRecommendationsList` are the visits to book.


```nolang
{
    "inputs": [
        {
            "accountId": "001xx0000000001AAA",
            "clinicalServiceRequestId": "0bVxx0000000001AAA",
            "recurringVisitSchedulingInput": {
                "visitType": "Recurring",
                "visitAddress": {
                    "street": "123 Market St",
                    "city": "San Francisco",
                    "state": "CA",
                    "postalCode": "94105",
                    "country": "USA"
                },
                "visitRecurrenceDetails": [
                    {
                        "recurrenceOrder": 1,
                        "startDate": "2027-02-01",
                        "schedulingPolicyId": "0VRxx0000000001AAA",
                        "serviceTerritoryId": "0Hhxx0000000001AAA",
                        "operatingHoursId": "0OHxx0000000001AAA",
                        "visitTimeSlots": [
                            {
                                "slotOrder": 1,
                                "slotStartTime": "09:00:00.000Z",
                                "slotEndTime": "10:00:00.000Z"
                            }
                        ],
                        "visitWorkTypes": [
                            {
                                "workTypeId": "08qxx0000000001AAA",
                                "transformedRecommendationsList": [
                                    {
                                        "resourceRecommendations": [
                                            {
                                                "resourceId": "0Hnxx0000000001AAA",
                                                "scheduleIntervalRecommendations": [
                                                    {
                                                        "startDateTime": "2027-02-02T09:00:00.000Z",
                                                        "endDateTime": "2027-02-02T10:00:00.000Z",
                                                        "sequence": 1
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        }
    ]
}
```

This sample response is for a successful recurring request.


```nolang
[
    {
        "actionName": "agentSchedManualVisits",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "careServiceVisitPlanIds": [
                "0csxx0000000001AAA"
            ]
        }
    }
]
```

## Error Messages

|Condition|Code|Message|
|---------|----|-------|
|A start of care request includes more than one series.|`INVALID_INPUT`|A start of care request supports only one visit. Provide a single recurring series in the VisitSchedulingInput parameter and try again.|
|Scheduling fails because of an unexpected server error.|`UNKNOWN_EXCEPTION`|Something went wrong and we couldn't schedule the home visits. Try again or ask your Salesforce admin for help.|
