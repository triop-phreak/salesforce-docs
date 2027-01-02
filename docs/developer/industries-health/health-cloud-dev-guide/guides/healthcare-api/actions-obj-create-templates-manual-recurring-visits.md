---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf20da1d997b5cf8aa3187329aaae7a831f335b0211404632f00be0c585f91b4
title: Create Templates for Manually Scheduled Recurring Visits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-create-templates-manual-recurring-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-templates-manual-recurring-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eca3ee827536f8467f929e39ab807e37874b959731f2b2c7b801424ba881cc93
products:
  - Health
---

# Create Templates for Manually Scheduled Recurring Visits Action

Creates template service appointments for manually scheduled start of care and recurring home visits. Depending on how each visit series is defined, the action creates a template for each visit, for each week of visits, or for the whole series. Schedule the visits with a separate action.

|Series type|Templates created|
|-----------|-----------------|
|Uses `visitTimeSlots`|One template for each visit|
|Uses operating hours, with a daily or weekly rule|One template for the whole series|
|Uses operating hours, with any other frequency, such as every two weeks or monthly|One template for each week that has visits|
|Uses operating hours, with `shouldGetCandidatesForEachVisit` set to `true`|One template for each visit, or one for each operating-hours time slot on that visit's day|

This action is available in API version 69.0 and later.

You must have Home Health enabled and the `orgHasHomeHealthManualAgenticSchedulingIA` org permission to use this action.

A request can create templates for 1 to 20 visits. Each recurrence rule must include `COUNT` or `UNTIL`, and `COUNT` must be from 1 to 20.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createTmplMnlSchdRcrVst`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|String|Required.<br/>The ID of the patient's account that the template service appointments are created for.|
|`clinicalServiceRequestId`|String|Required.<br/>The ID of the clinical service request that the visits belong to.|
|`recurringVisitSchedulingInput`|Apex|Required.<br/>An Apex `HealthCloudExt__RecurringVisitSchedulingInput` record that contains scheduling details such as service territory, scheduling policy, work types, visit address, and recurrence details per series. Each series requires a recurrence rule, a start date, and time slots. See [Recurring Visit Scheduling Input](#recurring-visit-scheduling-input).|
|`shouldGetCandidatesForEachVisit`|Boolean|Optional.<br/>Indicates whether to create a separate template service appointment for each visit and look up care resources for each visit. The default value is `false`. When `true`, a separate template is created for each visit regardless of the frequency or whether the visit times come from operating hours.|

## Recurring Visit Scheduling Input

`recurringVisitSchedulingInput` is a single `HealthCloudExt__RecurringVisitSchedulingInput` record.

|Field|Type|Description|
|-----|----|-----------|
|`serviceTerritoryId`|String|ID of the service territory that contains the care resources for the visits.|
|`schedulingPolicyId`|String|ID of the scheduling policy to use for the visits.|
|`timeZoneId`|String|Time zone for the visit times, such as `America/Los_Angeles`.|
|`visitAddress`|Object|Address where the visits take place. See [Visit Address](#visit-address).|
|`visitWorkTypes`|Array|Work types for the visits. A work type can include up to 13 work plan template IDs. See [Visit Work Types](#visit-work-types).|
|`visitRecurrenceDetails`|Array|One recurrence definition for each visit series. See [Visit Recurrence Details](#visit-recurrence-details).|

A series can override `serviceTerritoryId`, `schedulingPolicyId`, `visitAddress`, and `visitWorkTypes`.

### Visit Address

|Field|Type|Description|
|-----|----|-----------|
|`street`|String|Street address of the visit.|
|`city`|String|City of the visit.|
|`state`|String|State of the visit.|
|`postalCode`|String|Postal code of the visit.|
|`country`|String|Country of the visit.|

### Visit Work Types

|Field|Type|Description|
|-----|----|-----------|
|`workTypeId`|String|ID of the work type for the visits.|
|`skillIds`|Array|IDs of the skills required for the work type.|
|`workPlanTemplateIds`|Array|IDs of the work plan templates to assign to the template service appointments. Maximum of 13 IDs.|
|`preferredResources`|Array|IDs of the preferred care resources.|
|`requiredResources`|Array|IDs of the required care resources.|
|`excludedResources`|Array|IDs of the care resources to exclude.|
|`duration`|Integer|Visit duration in minutes. The value must be a whole number greater than 0, and it must fit in the visit time slot it applies to. A duration set on the series overrides a duration inherited from the top-level work type for the same work type.|

### Visit Recurrence Details

|Field|Type|Description|
|-----|----|-----------|
|`recurrenceOrder`|Integer|Order of this series in the request.|
|`startDate`|String|Date of the first visit in the series, in `YYYY-MM-DD` format. Combine `startDate` and `visitTimeSlots` so that every generated visit is in the future.|
|`rrule`|String|Required.<br/>RFC 5545 recurrence rule for the series. The rule must include `COUNT` or `UNTIL`. `COUNT` must be from 1 to 20. The request can include at most 20 visits across all series.|
|`operatingHoursId`|String|ID of the operating hours that supply the visit time slots. Required when the series doesn't include `visitTimeSlots`. Set `isTimeSlotFromOperatingHours` to `true` when the visit times come from these operating hours.|
|`isTimeSlotFromOperatingHours`|Boolean|Indicates whether the visit times come from the operating hours (`true`) or from `visitTimeSlots` (`false`).|
|`serviceTerritoryId`|String|Optional.<br/>Service territory for this series. Overrides the top-level `serviceTerritoryId`.|
|`schedulingPolicyId`|String|Optional.<br/>Scheduling policy for this series. Overrides the top-level `schedulingPolicyId`.|
|`visitAddress`|Object|Optional.<br/>Visit address for this series. Overrides the top-level `visitAddress`.|
|`visitWorkTypes`|Array|Optional.<br/>Work types for this series. Overrides the top-level `visitWorkTypes`.|
|`visitTimeSlots`|Array|Time slots for the series. Required when the series doesn't take its times from operating hours. Each slot includes `slotOrder`, `slotStartTime`, and `slotEndTime`. `slotEndTime` must be after `slotStartTime`.|

### Visit Time Slots

|Field|Type|Description|
|-----|----|-----------|
|`slotOrder`|Integer|Order of the time slot within the series.|
|`slotStartTime`|String|Required when the series doesn't use operating hours.<br/>Start time of the slot.|
|`slotEndTime`|String|End time of the slot. Must be after `slotStartTime`. The visit duration must fit between `slotStartTime` and `slotEndTime`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`templateContexts`|Apex[]|A collection of Apex `HealthCloudExt__ManualVisitSchedulingTemplateContext` records that contain details about the created template service appointments and their scheduling context. The collection includes one record for each template, up to a maximum of 20 records.|
|`recurringVisitSchedulingOutput`|Apex|An Apex `HealthCloudExt__RecurringVisitSchedulingInput` record that is a copy of `recurringVisitSchedulingInput`. The work type in each visit series lists the template service appointments created for that series in `templateServiceAppointmentIdList`.|
|`isSuccess`|Boolean|A Boolean value that indicates whether the template service appointments were created (`true`) or not (`false`).|
|`errorMessage`|String|The error message returned when the template service appointments weren't created.|

## Example

**POST**

This sample request is for the Create Templates for Manually Scheduled Recurring Visits action. The series uses visit time slots and creates four weekly visits. The 60-minute duration fits in the two-hour time slot.


```nolang
{
    "inputs": [
        {
            "accountId": "001xx000003DGb2AAG",
            "clinicalServiceRequestId": "0jyxx0000000001EAA",
            "useGetCareResourcesForAllVisits": false,
            "recurringVisitSchedulingInput": {
                "serviceTerritoryId": "0Hhxx0000000001EAA",
                "schedulingPolicyId": "a0cxx0000000001EAA",
                "timeZoneId": "America/Los_Angeles",
                "visitAddress": {
                    "street": "123 Market St",
                    "city": "San Francisco",
                    "state": "CA",
                    "postalCode": "94105",
                    "country": "USA"
                },
                "visitWorkTypes": [
                    {
                        "workTypeId": "08qxx0000000001EAA",
                        "duration": 60,
                        "skillIds": [
                            "04vxx0000000001EAA"
                        ],
                        "workPlanTemplateIds": [
                            "7Iyxx0000000001EAA"
                        ]
                    }
                ],
                "visitRecurrenceDetails": [
                    {
                        "recurrenceOrder": 1,
                        "startDate": "2027-02-11",
                        "rrule": "FREQ=WEEKLY;COUNT=4;BYDAY=TH",
                        "isTimeSlotFromOperatingHours": false,
                        "visitTimeSlots": [
                            {
                                "slotOrder": 1,
                                "slotStartTime": "09:00",
                                "slotEndTime": "11:00"
                            }
                        ]
                    }
                ]
            }
        }
    ]
}
```

This sample response is for a successful call. `templateContexts` is shortened with "...". `recurringVisitSchedulingOutput` is a copy of `recurringVisitSchedulingInput`, and the series work type lists the created template service appointments in `templateServiceAppointmentIdList`. `templateContexts` includes one record for each template.


```nolang
[
    {
        "actionName": "createTmplMnlSchdRcrVst",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isSuccess": true,
            "errorMessage": null,
            "templateContexts": [
                ...
            ],
            "recurringVisitSchedulingOutput": {
                "serviceTerritoryId": "0Hhxx0000000001EAA",
                "schedulingPolicyId": "a0cxx0000000001EAA",
                "timeZoneId": "America/Los_Angeles",
                "visitAddress": {
                    "street": "123 Market St",
                    "city": "San Francisco",
                    "state": "CA",
                    "postalCode": "94105",
                    "country": "USA"
                },
                "visitWorkTypes": [
                    {
                        "workTypeId": "08qxx0000000001EAA",
                        "duration": 60,
                        "skillIds": [
                            "04vxx0000000001EAA"
                        ],
                        "workPlanTemplateIds": [
                            "7Iyxx0000000001EAA"
                        ]
                    }
                ],
                "visitRecurrenceDetails": [
                    {
                        "recurrenceOrder": 1,
                        "startDate": "2027-02-11",
                        "rrule": "FREQ=WEEKLY;COUNT=4;BYDAY=TH",
                        "isTimeSlotFromOperatingHours": false,
                        "visitTimeSlots": [
                            {
                                "slotOrder": 1,
                                "slotStartTime": "09:00",
                                "slotEndTime": "11:00"
                            }
                        ],
                        "visitWorkTypes": [
                            {
                                "workTypeId": "08qxx0000000001EAA",
                                "templateServiceAppointmentIdList": [
                                    "08pxx0000000001AAA",
                                    "08pxx0000000002AAA",
                                    "08pxx0000000003AAA",
                                    "08pxx0000000004AAA"
                                ]
                            }
                        ]
                    }
                ]
            }
        }
    }
]
```
