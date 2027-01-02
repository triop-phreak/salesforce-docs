---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5093cfb65a425440fad313b7044f8e0bd6bfa3b041f47e1b1a6d7f8dc21a1450
title: Get Resources for Manual Scheduling Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-get-resources-manual-scheduling.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-resources-manual-scheduling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64861a6797cb737e01fa745d97ccdf5527f66a48e8c67cf9420258801abef6e8
products:
  - Health
---

# Get Resources for Manual Scheduling Action

Recommend resources to use when you manually schedule a start of care visit or recurring visits.

This action is available in API version 61.0 and later.

## Special Access Rules

The Get Resources for Manual Scheduling action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getResourcesForMnlScheduling`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`operatingHoursId`|String|ID of the operating hours record that specifies the time slots to schedule a home visit.|
|`recurringDaysList`|List \<String>|Comma-delimited list of days to schedule recurring home visits. For example, `Monday`, `Thursday`, and `Saturday`. If `recurrenceFrequencyType` parameter is set to `Weekly`, the `recurringDaysList` parameter is required.|
|`recurrenceFrequencyCount`|Integer|Number of recurring home visits to be scheduled `Weekly` or `Daily`, based on the value specified in the `recurrenceFrequencyType` parameter.<br/> When `recurrenceFrequencyType` parameter value is `Weekly`, the `recurrenceFrequencyCount` parameter value specifies the number of home visits to schedule per week. When `recurrenceFrequencyType` parameter value is `Daily`, the `recurrenceFrequencyCount` parameter value specifies the number of home visits to schedule per day.|
|`recurrenceFrequencyType`|String|Required<br/>Type of recurring home visits. Valid values are:<br/> <ul><li>`Daily`</li><li>`Weekly`</li></ul> <br/>If the value is set to `Weekly`, the `recurringDaysList` parameter is required.|
|`resourceRecommendationCount`|Integer|Required<br/>Maximum number of resource recommendations to be shown to the scheduler.|
|`schedulingPolicyId`|String|Required<br/>ID of the home health scheduling policy to be used to identify care resources available for the home visits.|
|`serviceAppointmentId`|String|Required<br/>ID of a service appointment record that’s used to get the eligible resources for the home visits.|
|`visitsRequired`|Integer|Required<br/>Number of recurring home visits to schedule.|
|`visitType`|String|Required<br/>Type of home visit to fetch the resources for. Valid values are:<br/> <ul><li>`Start of Care`</li><li>`Recurring`</li></ul>|
|`workTypeId`|String|ID of the work type record used to get the resources for the home visit.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`endDateTime`|Datetime|Scheduled end for the returned slot.|
|`grade`|Integer|Grade for the resource recommendation.|
|`manualSchedulingRecommendations`|JSON|JSON collection of the `resourceRecommendations` parameter that contains resource details such as resource name, resource ID, and their available time intervals.|
|`recommendationGrade`|Integer|Grade for the resource and slot combination.|
|`resourceId`|String|ID of the selected service resource.|
|`resourceName`|String|Name of the selected service resource.|
|`resourceRecommendations`|JSON|JSON collection for each resource that contains resource details such as resource name, resource ID, their available time slots, and the grade for the resource recommendation.|
|`sequence`|Integer|Sequence of this interval in the returned list of resources.|
|`startDateTime`|Datetime|Scheduled start for the returned slot.|
|`scheduleIntervalRecommendations`|JSON|JSON that contains time interval details for the recommended resource. The details include start date, end date, grade for the time slot, and the sequence number in which the service appointment gets scheduled.|
|`visitType`|String|Type of home visit to fetch the resources for. Valid values are:<br/> <ul><li>`Start of Care`</li><li>`Recurring`</li></ul>|

## Example

**GET**

This sample request is for the Get Resources for Manual Scheduling action.


```nolang

{
    "inputs": [
        {
            "visitType": "Recurring",
            "schedulingPolicyId": "a0cSGxx0000CD37YAG",
            "workTypeId": "08qSG0000004zBNYxx",
            "recurrenceFrequencyType": "WEEKLY",
            "recurrenceFrequencyCount": 2,
            "visitsRequired": 2,
            "recurringDaysList": "Monday,Tuesday",
            "resourceRecommendationCount": 3,
            "operatingHoursId": "0OHSG00000xxSUH4A4",
            "serviceAppointmentId": "08pSG00000xxUrdYAG"
        }
    ]
}

```

This sample response is for the Get Resources for Manual Scheduling action.


```nolang

{
    {
        "visitType": "Recurring",
        "manualSchedulingRecommendations": [
            {
                "resourceRecommendations": [
                    {
                        "scheduleIntervalRecommendations": [
                            {
                                "startDateTime": "2024-08-05T12:59:59.000Z",
                                "sequence": 1,
                                "grade": "100",
                                "endDateTime": "2024-08-05T01:00:00.000Z"
                            },
                            {
                                "startDateTime": "2024-08-06T05:15:00.000Z",
                                "sequence": 2,
                                "grade": "0",
                                "endDateTime": "2024-08-06T02:00:00.000Z"
                            }
                        ],
                        "resourceName": "Allen Smith",
                        "resourceId": "0HnSG00000085yb0xx"
                    }
                ],
                "recommendationGrade": "85"
            }
        ]
    }
}
```

