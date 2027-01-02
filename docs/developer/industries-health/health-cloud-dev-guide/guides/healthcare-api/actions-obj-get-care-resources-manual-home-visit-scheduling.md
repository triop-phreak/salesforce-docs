---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34b78caf61970a06997a92d3570ac65d643580b4b5dbc0c9f14de15263dd3ea2
title: Get Care Resources for Manual Home Visit Scheduling Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-get-care-resources-manual-home-visit-scheduling.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-care-resources-manual-home-visit-scheduling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 964dbae94e1e0d36a6399e1dfe96d318440641415d53104512e2bce9353dc57a
products:
  - Health
---

# Get Care Resources for Manual Home Visit Scheduling Action

Recommends care resources for template of service appointments when manually scheduling start of care or recurring home visits. The action recommends care resources and time slots for up to 20 template service appointments in one request.

This action is available in API version 69.0 and later.

You must have the `orgHasHomeHealthManualAgenticSchedulingIA` org permission to use this action.

Each visit series can include up to the number of combined recommendation sets specified by `careResourceRecommendationCount`. The default value is 5.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getCareRsrceForMnlHmVstSchd`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`templateContexts`|Apex[]|Required.<br/>A collection of up to 20 Apex `HealthCloudExt__ManualVisitSchedulingTemplateContext` records that contain the details of the template service appointments to recommend care resources for. See [Template Contexts](#template-contexts).|
|`careResourceRecommendationCount`|Integer|Optional.<br/>The maximum number of care resource recommendations to show for each template context. The default value is 5.|
|`recurringVisitSchedulingInput`|Apex|Required.<br/>An Apex `HealthCloudExt__RecurringVisitSchedulingInput` record returned by the `createTmplMnlSchdRcrVst` action. The work type in each visit series lists its template service appointments. The action returns a copy of this input with the care resource recommendations for each series work type.|

## Template Contexts

Pass the `templateContexts` returned by the `createTmplMnlSchdRcrVst` action. Each template context requires `templateServiceAppointmentId`, `visitType`, and `schedulingPolicyId`. `visitType` must be `StartOfCare` or `Recurring`. A template with `visitType` set to `Recurring` and `visitsRequired` greater than 1 also requires `operatingHoursId` and `recurringDaysList`.

Each `templateContexts` record is a `HealthCloudExt__ManualVisitSchedulingTemplateContext` record.

|Field|Description|
|-----|-----------|
|`seriesIndex`|Index of the visit series.|
|`templateServiceAppointmentId`|ID of the template service appointment.|
|`visitType`|Type of visit. Valid values are `StartOfCare` and `Recurring`.|
|`schedulingPolicyId`|ID of the scheduling policy.|
|`serviceTerritoryId`|ID of the service territory.|
|`operatingHoursId`|ID of the operating hours. Required when `visitType` is `Recurring` and `visitsRequired` is greater than 1.|
|`workTypeId`|ID of the work type.|
|`recurrenceFrequencyType`|Frequency of the recurring visits.|
|`recurringDaysList`|Comma-separated days for the recurring visits. Use full day names, such as `Monday,Thursday`, or two-letter codes, such as `MO,TH`. Required when `visitType` is `Recurring` and `visitsRequired` is greater than 1.|
|`rrule`|RFC 5545 recurrence rule for the series.|
|`visitsRequired`|Number of visits required for the series.|
|`firstVisitStartDateTime`|Start date and time of the first visit.|
|`firstVisitEndDateTime`|End date and time of the first visit.|
|`recurringVisitDates`|Dates of the recurring visits.|
|`workPlanTemplateIds`|IDs of the work plan templates for the visits.|
|`additionalVisitInstructions`|Additional instructions for the visits.|
|`additionalVisitInstructionTitle`|Title of the additional visit instructions.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recurringVisitSchedulingOutput`|Apex|An Apex `HealthCloudExt__RecurringVisitSchedulingInput` record that's a copy of `recurringVisitSchedulingInput`. The work type in each visit series lists the care resource recommendations for its template service appointments in `manualSchedulingRecommendationResponses` and `transformedRecommendationsList`. `transformedRecommendationsList` holds up to `careResourceRecommendationCount` combined recommendation sets for the series, best first.|
|`isSuccess`|Boolean|A Boolean value that indicates whether the care resources were recommended for the specified template contexts (`true`) or not (`false`).|
|`errorMessage`|String|The error message returned when recommending care resources fails.|

## Example

**POST**

This sample request is for the Get Care Resources for Manual Home Visit Scheduling action. The request asks for recommendations for four recurring template service appointments in one weekly series.


```nolang
{
    "inputs": [
        {
            "careResourceRecommendationCount": 5,
            "templateContexts": [
                {
                    "seriesIndex": 0,
                    "templateServiceAppointmentId": "08pxx0000000001AAA",
                    "visitType": "Recurring",
                    "schedulingPolicyId": "a0cxx0000000001EAA",
                    "serviceTerritoryId": "0Hhxx0000000001EAA",
                    "workTypeId": "08qxx0000000001EAA",
                    "visitsRequired": 1,
                    "firstVisitStartDateTime": "2027-02-11T17:00:00.000Z",
                    "firstVisitEndDateTime": "2027-02-11T19:00:00.000Z"
                },
                {
                    "seriesIndex": 1,
                    "templateServiceAppointmentId": "08pxx0000000002AAA",
                    "visitType": "Recurring",
                    "schedulingPolicyId": "a0cxx0000000001EAA",
                    "serviceTerritoryId": "0Hhxx0000000001EAA",
                    "workTypeId": "08qxx0000000001EAA",
                    "visitsRequired": 1,
                    "firstVisitStartDateTime": "2027-02-18T17:00:00.000Z",
                    "firstVisitEndDateTime": "2027-02-18T19:00:00.000Z"
                },
                {
                    "seriesIndex": 2,
                    "templateServiceAppointmentId": "08pxx0000000003AAA",
                    "visitType": "Recurring",
                    "schedulingPolicyId": "a0cxx0000000001EAA",
                    "serviceTerritoryId": "0Hhxx0000000001EAA",
                    "workTypeId": "08qxx0000000001EAA",
                    "visitsRequired": 1,
                    "firstVisitStartDateTime": "2027-02-25T17:00:00.000Z",
                    "firstVisitEndDateTime": "2027-02-25T19:00:00.000Z"
                },
                {
                    "seriesIndex": 3,
                    "templateServiceAppointmentId": "08pxx0000000004AAA",
                    "visitType": "Recurring",
                    "schedulingPolicyId": "a0cxx0000000001EAA",
                    "serviceTerritoryId": "0Hhxx0000000001EAA",
                    "workTypeId": "08qxx0000000001EAA",
                    "visitsRequired": 1,
                    "firstVisitStartDateTime": "2027-03-04T17:00:00.000Z",
                    "firstVisitEndDateTime": "2027-03-04T19:00:00.000Z"
                }
            ],
            "recurringVisitSchedulingInput": {
                "serviceTerritoryId": "0Hhxx0000000001EAA",
                "schedulingPolicyId": "a0cxx0000000001EAA",
                "timeZoneId": "America/Los_Angeles",
                "visitWorkTypes": [
                    {
                        "workTypeId": "08qxx0000000001EAA",
                        "duration": 60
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
    ]
}
```

This sample response is for a successful call, shortened with "...". `recurringVisitSchedulingOutput` is a copy of `recurringVisitSchedulingInput`. The series work type lists one recommendation for each template service appointment in `manualSchedulingRecommendationResponses`, and the combined recommendation sets, best first, in `transformedRecommendationsList`.


```nolang
[
    {
        "actionName": "getCareRsrceForMnlHmVstSchd",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isSuccess": true,
            "errorMessage": null,
            "recurringVisitSchedulingOutput": {
                "serviceTerritoryId": "0Hhxx0000000001EAA",
                "schedulingPolicyId": "a0cxx0000000001EAA",
                ...
                "visitRecurrenceDetails": [
                    {
                        "rrule": "FREQ=WEEKLY;COUNT=4;BYDAY=TH",
                        ...
                        "visitWorkTypes": [
                            {
                                "workTypeId": "08qxx0000000001EAA",
                                "templateServiceAppointmentIdList": [
                                    "08pxx0000000001AAA",
                                    ...
                                ],
                                "manualSchedulingRecommendationResponses": [
                                    {
                                        "templateServiceAppointmentId": "08pxx0000000001AAA",
                                        "visitType": "Recurring",
                                        "manualSchedulingRecommendations": [
                                            ...
                                        ]
                                    },
                                    ...
                                ],
                                "transformedRecommendationsList": [
                                    {
                                        "recommendationGrade": "94",
                                        "resourceRecommendations": [
                                            ...
                                        ]
                                    },
                                    ...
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
